import { getAuthorInitials, getAuthorPhoto } from '../utils/authors';

const AuthorAvatar = ({ author }: { author: string }) => {
  const photo = getAuthorPhoto(author);

  if (photo) {
    return <img src={photo} alt={author} className="w-12 h-12 rounded-full object-cover" />;
  }

  return (
    <div
      className="w-12 h-12 rounded-full bg-vernil-700 text-cream flex items-center justify-center font-display text-lg"
      aria-label={author}
    >
      {getAuthorInitials(author)}
    </div>
  );
};

export default AuthorAvatar;
