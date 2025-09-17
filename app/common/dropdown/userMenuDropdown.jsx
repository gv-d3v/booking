import { signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const UserMenuDropdown = ({ handleSignUpButton, handleLogInButton, session, dropdowns }) => {
  const router = useRouter();

  return (
    <div className={`dropdown-menu ${dropdowns.profile ? "show" : ""}`}>
      <ul>
        {session ? (
          <li
            className="cursor-pointer"
            onClick={() => {
              router.push("/profile");
            }}
          >
            Profile
          </li>
        ) : (
          <li
            className="cursor-pointer"
            onClick={() => {
              handleLogInButton();
            }}
          >
            Log in
          </li>
        )}
        {session ? (
          <li
            className="cursor-pointer"
            onClick={() => {
              signOut();
            }}
          >
            Sign Out
          </li>
        ) : (
          <li
            className="cursor-pointer"
            onClick={() => {
              handleSignUpButton();
            }}
          >
            Sign up
          </li>
        )}
        <hr className="line-break" />
        <li>
          <Link href="/vouchers">Vouchers</Link>
        </li>
        <li>
          <Link href="/help-desk">Help Desk</Link>
        </li>
      </ul>
    </div>
  );
};

export default UserMenuDropdown;
