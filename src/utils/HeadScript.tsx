import React from 'react';
import Script from 'next/script'; // Only if using Next.js; remove if not

const HeadScript = () => {
  return (
    <>
      <Script
        id="microsoft-clarity"
        strategy="lazyOnload" // Consistent with GTM for non-critical load
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "pyd5ve3j8t");
          `,
        }}
      />
    </>
  );
};

export default HeadScript;