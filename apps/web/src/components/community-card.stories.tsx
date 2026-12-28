import type { Meta, StoryObj } from "@storybook/react-vite";
import { Heart, MessageCircle, Star, Users } from "lucide-react";
import type { CommunityItem } from "@/store/api";

const item: CommunityItem = {
  id: "community-1",
  name: "Warm Saturday Crunch",
  description: "A touch-sensitive blues rock setup for low-volume practice.",
  user: {
    displayName: "Tone Explorer",
    bio: null,
    location: "Warsaw",
  },
  stats: {
    averageRating: 4.8,
    ratingCount: 12,
    commentCount: 4,
    favoriteCount: 8,
  },
};

function CommunityCardPreview({ item }: Readonly<{ item: CommunityItem }>) {
  return (
    <article className="panel community-card" style={{ maxWidth: "28rem" }}>
      <div className="community-card__creator">
        <Users size={16} aria-hidden="true" />
        {item.user?.displayName ?? "Anonymous"}
      </div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="community-stats">
        <span>
          <Star size={14} aria-hidden="true" />
          {item.stats.averageRating?.toFixed(1)} ({item.stats.ratingCount})
        </span>
        <span>
          <MessageCircle size={14} aria-hidden="true" />
          {item.stats.commentCount}
        </span>
        <span>
          <Heart size={14} aria-hidden="true" />
          {item.stats.favoriteCount}
        </span>
      </div>
      <div className="community-card__actions">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            className="rating-button"
            type="button"
            key={value}
            aria-label={`Rate ${value} out of 5`}
          >
            {value}
          </button>
        ))}
        <button className="icon-button" type="button" aria-label="Add to favorites">
          <Heart size={17} />
        </button>
      </div>
    </article>
  );
}

const meta = {
  title: "ToneLab/Community/CommunityCard",
  component: CommunityCardPreview,
  args: { item },
  parameters: { a11y: { test: "error" } },
} satisfies Meta<typeof CommunityCardPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Published: Story = {};
