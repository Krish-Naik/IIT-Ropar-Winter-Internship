type Profile = {
    username: string;
    bio: string | null;
    avatarUrl?: string;
}

let user1: Profile = {
    username: "jane_smith",
    bio: null
};

let user2: Profile = {
    username: "john_doe",
    bio: "Just a regular user.",
    avatarUrl: "http://example.com/avatar.jpg"
};

function showProfile(profile: Profile): void {
    console.log(`Username: ${profile.username}`);
    console.log(`Bio: ${profile.bio ?? "No bio available."}`);
    console.log(`Avatar URL: ${profile.avatarUrl ?? "No avatar provided."}`);
}
showProfile(user1);
showProfile(user2);
