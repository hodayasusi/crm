import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/lib/utils";

const PlaceholderPage = ({ icon: Icon, title, message, ctaText, ctaLink }) => {
  return (
    <div className="p-6 max-w-7xl mx-auto text-center h-full flex flex-col justify-center items-center">
      <Icon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-4">{message}</p>
      {ctaText && ctaLink && (
        <Button asChild>
          <Link to={createPageUrl(ctaLink)}>{ctaText}</Link>
        </Button>
      )}
    </div>
  );
};

export default PlaceholderPage;