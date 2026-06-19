"use client";

import { useEffect } from 'react';

const ForceRedirect = () => {
  useEffect(() => {
    window.location.replace("/kabar/berita");
  }, []);

  return null; 
};

export default ForceRedirect;