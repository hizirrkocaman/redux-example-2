import { useAppSelector } from "./redux/store";
import { selectEmail } from "./redux/userSlice";

const UserProfile = () => {
  const email = useAppSelector(selectEmail);

  return (
    <div className="text-2xl flex gap-2">
      <span className="text-gray-800">{email}</span>
      <span>{email ? "🎉" : ""}</span>
    </div>
  );
};

export default UserProfile;
