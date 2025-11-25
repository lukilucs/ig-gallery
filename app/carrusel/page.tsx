import Image from "next/image";

interface InstagramMedia {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  owner: string;
  timestamp: string;
  caption?: string;
  permalink: string;
}

const refreshInterval = 3600;

export async function getProfileID() {
  const url = `https://graph.instagram.com/v24.0/me?fields=user_id&access_token=${process.env.INSTAGRAM_KEY}`;

  const response = await fetch(url, {
    next: { revalidate: refreshInterval },
  });

  if (!response.ok) {
    console.error(`Failed to fetch profile ID. Status: ${response.status}`);
    return { user_id: "null" };
  }
  return response.json();
}

export async function getPostIds(Ig_id: string) {
  const url = `https://graph.instagram.com/v24.0/${Ig_id}/media?access_token=${process.env.INSTAGRAM_KEY}&fields=id`;

  const response = await fetch(url, {
    next: { revalidate: refreshInterval },
  });

  if (!response.ok) {
    console.error(
      `Failed to fetch post IDs for ${Ig_id}. Status: ${response.status}`
    );
    return null;
  }

  const jsonResponse: { data: { id: string }[] } = await response.json();
  const postIds = jsonResponse.data.map((item) => item.id);
  return postIds.slice(0, 25); // Limit to 25 posts
}

export async function getMediaData(ids: string[]): Promise<InstagramMedia[]> {
  const fields = "id,media_type,media_url,owner,timestamp,caption,permalink";

  const mediaPromises = ids.map(async (id) => {
    const mediaUrl = `https://graph.instagram.com/v24.0/${id}?fields=${fields}&access_token=${process.env.INSTAGRAM_KEY}`;

    try {
      const response = await fetch(mediaUrl, {
        next: { revalidate: refreshInterval },
      });

      if (!response.ok) {
        console.error(
          `Media data request for ID ${id} failed with status: ${response.status}`
        );
        return null;
      }
      const mediaData: InstagramMedia = await response.json();

      if (
        mediaData.media_type === "CAROUSEL_ALBUM" // || mediaData.media_type === "IMAGE" || mediaData.media_type === "VIDEO"
      ) {
        return mediaData;
      } else {
        return null;
      }
    } catch (error) {
      console.error(`Error fetching media data for ID ${id}:`, error);
      return null;
    }
  });

  const mediaResponses = await Promise.all(mediaPromises);
  return mediaResponses.filter(
    (response): response is InstagramMedia => response !== null
  );
}

export default async function CarruselGalery() {
  let images: InstagramMedia[] = [];
  let profileId: string | undefined;

  try {
    const profileData = await getProfileID();
    profileId = profileData.user_id;
    //console.log("Fetched Profile ID:", profileId);

    if (profileId && profileId !== "null") {
      const postIds = await getPostIds(profileId);
      //console.log("Fetched Post IDs:", postIds);

      if (postIds && postIds.length > 0) {
        images = await getMediaData(postIds);
        console.log("Fetched Media Data:", images);
      }
    }
  } catch (error) {
    return (
      <div className="mx-auto max-w-7xl p-4">
        <p className="text-gray-500">No Instagram images to display.</p>
      </div>
    );
  }

  return (
    <div className="bg-primary min-w-[1440px] grid grid-cols-3 mx-auto p-4 gap-4">
      {images.length > 0 ? (
        images.map((image) => (
          <a
            key={image.id}
            href={image.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block w-full aspect-square overflow-hidden rounded-lg group"
          >
            <Image
              src={image.media_url}
              alt={image.caption || "Instagram image"}
              width={300}
              height={300}
              className="object-cover w-full h-full rounded-lg"
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1 p-1 bg-black/50 rounded-full">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            </div>
          </a>
        ))
      ) : (
        <p className="text-gray-500">No Instagram images to display.</p>
      )}
    </div>
  );
}
