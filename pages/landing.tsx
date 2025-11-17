// pages/landing.tsx
import React from "react";
import Card from "@/components/Card";

const Landing: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-xl font-extralight">Landing Page</h1>
      <div className="mt-6 space-y-6">
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};

export default Landing;
 