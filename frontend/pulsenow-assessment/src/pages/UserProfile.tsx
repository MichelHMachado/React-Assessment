import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  const { firstName, lastName, email, phone, role, address } = user;

  return (
    <div className="relative min-h-screen bg-black text-white px-6 py-20">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute left-0 right-0 top-[-10%] h-[900px] w-[900px] mx-auto rounded-full bg-[radial-gradient(circle_350px_at_50%_250px,#ffffff25,#000000)]" />
      </div>

      <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl p-10 shadow-xl">
        <h1 className="text-4xl font-bold mb-10 text-center">My Profile</h1>

        <div className="space-y-6">
          <div>
            <p className="text-gray-400 text-sm">Full Name</p>
            <p className="text-xl font-semibold">
              {firstName} {lastName}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">Email</p>
            <p className="text-lg">{email}</p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">Phone</p>
            <p className="text-lg">{phone}</p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">Role</p>
            <p className="text-lg capitalize">{role}</p>
          </div>

          {address && (
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              <p className="text-lg">
                {address.street}, {address.city}, {address.state} —{" "}
                {address.zipCode}, {address.country}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
