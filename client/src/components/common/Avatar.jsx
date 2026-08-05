const Avatar = ({ name = "User", size = "sm" }) => {
  const initial = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className={`avatar avatar-${size}`}>
      {initial}
    </div>
  );
};

export default Avatar;
