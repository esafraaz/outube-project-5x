/** @type {import('next').NextConfig} */
const nextConfig = {
    // Allows the Next.js dev server to be used via local network IPs without blocking HMR
    allowedDevOrigins: ['192.168.10.54', 'localhost'],
    async headers() {
        return [
            {
                source: "/api/:path*",
                headers: [
                    { key: "Access-Control-Allow-Origin", value: "*" },
                    { key: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" },
                ]
            }
        ];
    }
};

export default nextConfig;
