import amy from "./assets/avatars/image-amyrobson.webp";
import max from "./assets/avatars/image-maxblagun.webp";
import ram from "./assets/avatars/image-ramsesmiron.webp";
import julius from "./assets/avatars/image-juliusomo.webp";

export const initialData = {
  currentUser: {
    image: {
      png: julius,
    },
    username: "juliusomo",
  },
  comments: [
    {
      id: 1,
      content:
        "Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well.",
      createdAt: "1 month ago",
      score: 12,
      user: {
        image: { png: amy },
        username: "amyrobson",
      },
      replies: [],
    },
    {
      id: 2,
      content:
        "Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!",
      createdAt: "2 weeks ago",
      score: 5,
      user: {
        image: { png: max },
        username: "maxblagun",
      },
      replies: [
        {
          id: 3,
          content:
            " If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first.",
          createdAt: "1 week ago",
          score: 4,
          replyingTo: "maxblagun",
          user: {
            image: { png: ram },
            username: "ramsesmiron",
          },
          replies: [],
        },
        {
          id: 4,
          content:
            "I couldn’t agree more with this. Everything moves so fast...",
          createdAt: "2 days ago",
          score: 2,
          replyingTo: "ramsesmiron",
          user: {
            image: { png: julius },
            username: "juliusomo",
          },
          replies: [],
        },
      ],
    },
  ],
};
