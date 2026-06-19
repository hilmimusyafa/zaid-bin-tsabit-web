"use client";

import { useEffect } from 'react';

const ForceRedirect = () => {
  useEffect(() => {
    window.location.replace("/admin/link");
  }, []);

  return null; 
};

export default ForceRedirect;