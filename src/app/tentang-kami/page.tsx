"use client";

import { useEffect } from 'react';

const ForceRedirect = () => {
  useEffect(() => {
    window.location.replace("/tentang-kami/yayasan");
  }, []);

  return null; 
};

export default ForceRedirect;