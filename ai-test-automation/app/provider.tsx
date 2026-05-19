"use client"
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { UserDetailContext } from '@/context/UserDetailContext';

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = useUser();
  const [userDetail, setUserDetail] = useState<any>(null);

  useEffect(() => {
    if (user) {
      CreateNewUser();
    }
  }, [user])

  const CreateNewUser = async () => {
    try {
      const result = await axios.post('/api/users', {});
      console.log("Result", result);
      setUserDetail(result.data?.user);
    } catch (e) {
      console.error("Error syncing user in Provider:", e);
    }
  };

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <div>{children}</div>
    </UserDetailContext.Provider>
  )
}

export default Provider
