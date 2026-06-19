"use client";

import { useEffect } from 'react';

const ForceRedirect = () => {
  useEffect(() => {
    window.location.replace("/program/kober");
  }, []);

  return null; 
};

export default ForceRedirect;