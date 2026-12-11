const styles = `
.ua-avatar {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  overflow: hidden;
  border: 1px solid rgba(20, 23, 26, 0.2);
  border-radius: 50%;
  background: #F6F4EE;
  object-fit: cover;
}
`

type UserAvatarProps = {
  image?: string | null
  name?: string | null
  size?: number
}

export default function UserAvatar({ image, name, size = 28 }: UserAvatarProps) {
  return (
    <>
      <style>{styles}</style>
      {image ? (
        // Profile pictures are arbitrary external URLs managed by Better Auth.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="ua-avatar" style={{ width: size, height: size }} src={image} alt="" />
      ) : (
        <svg
          className="ua-avatar"
          style={{ width: size, height: size }}
          viewBox="0 0 32 32"
          role="img"
          aria-label={`${name ?? "User"} profile placeholder`}
        >
          <circle cx="16" cy="16" r="16" fill="#F6F4EE" />
          <circle cx="16" cy="12" r="5" fill="#5C646D" />
          <path d="M6 29c1.6-5 5-7.5 10-7.5S24.4 24 26 29" fill="#5C646D" />
        </svg>
      )}
    </>
  )
}
