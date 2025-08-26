import React from 'react';
import { NextPage } from 'next';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { UserProfile } from '../components/UserProfile';
import { Button } from '../components/ui/Button';

const ProfilePage: NextPage = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold">Profile</h1>
      <UserProfile user={user} />
      <Button>Edit Profile</Button>
    </div>
  );
};

export default ProfilePage;