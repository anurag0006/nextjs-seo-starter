import { Html, Head, Main, NextScript } from "next/document";
import { siteConfig } from "@/lib/site";

export default function Document() {
  return (
    <Html lang={siteConfig.language}>
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {/* Search Console verification, if you don't verify by DNS:
            <meta name="google-site-verification" content="YOUR_TOKEN" /> */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
