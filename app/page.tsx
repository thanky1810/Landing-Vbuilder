import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import {
  Youtube,
  Facebook,
  Instagram,
  Twitter,
  MessageCircle,
  Star,
} from "lucide-react";
import { FaTiktok } from "react-icons/fa6";

import Image from "next/image";
import Logo from "./public/Vlogo_full.png";
import workSpace from "./public/image.png";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#293352] relative overflow-hidden">
      <header className="relative z-20 flex items-center justify-between p-6">
        <div className="flex items-center">
          <Image
            src={Logo}
            alt="V.Builder Logo"
            width={120}
            height={40}
            className="h-8 w-auto"
          />
        </div>
      </header>

      <div className="relative z-10 container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="animate-fade-in-up">
              <h1 className="text-8xl md:text-9xl font-bold mb-6 leading-tight animate-title-gradient">
                V.Builder
              </h1>
              <p className="text-2xl md:text-3xl text-white/90 mb-8 leading-relaxed max-w-2xl animate-fade-in font-medium">
                The space for builders — sparking creativity, fostering
                connection, driving projects further.
              </p>
            </div>

            <div className="grid gap-4">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div>
                    <CardTitle className="text-white text-lg mb-1">
                      Build
                    </CardTitle>
                    <CardDescription className="text-white/80 text-sm">
                      Create amazing projects
                    </CardDescription>
                  </div>
                </div>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🤝</span>
                  </div>
                  <div>
                    <CardTitle className="text-white text-lg mb-1">
                      Connect
                    </CardTitle>
                    <CardDescription className="text-white/80 text-sm">
                      Join the community
                    </CardDescription>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Right Column - Creative Workspace Image */}
          <div className="relative">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 overflow-hidden">
              <div className="relative">
                <Image
                  src={workSpace}
                  alt="Creative Workspace"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4">
                    <h3 className="text-white font-semibold text-lg mb-1">
                      Creative Workspace
                    </h3>
                    <p className="text-white/80 text-sm">
                      Where ideas come to life
                    </p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <div
              className="flex items-center justify-center gap-3"
              style={{ paddingTop: 10 }}
            >
              <a
                href="https://www.facebook.com/profile.php?id=61578314760398"
                target="_blank" // mở tab mới
                rel="noopener noreferrer" // bảo mật
              >
                <Facebook
                  className="w-6 h-6 text-white/80 hover:text-white cursor-pointer transition-colors"
                  style={{
                    width: 50,
                    height: 50,
                  }}
                  href="https://www.facebook.com/profile.php?id=61578314760398"
                />
              </a>
              <a
                href="https://www.instagram.com/v_builders.vn?igsh=NHloN3F0bmk5ZWZx&utm_source=qr"
                target="_blank" // mở tab mới
                rel="noopener noreferrer" // bảo mật
              >
                <Instagram
                  className="w-6 h-6 text-white/80 hover:text-white cursor-pointer transition-colors"
                  style={{
                    width: 50,
                    height: 50,
                  }}
                  href="https://www.instagram.com/v_builders.vn?igsh=NHloN3F0bmk5ZWZx&utm_source=qr"
                />
              </a>

              <a
                href="https://x.com/v_builder84825"
                target="_blank" // mở tab mới
                rel="noopener noreferrer" // bảo mật
              >
                <Twitter
                  className="w-6 h-6 text-white/80 hover:text-white cursor-pointer transition-colors"
                  style={{
                    width: 50,
                    height: 50,
                  }}
                />
              </a>

              <a
                href="https://www.tiktok.com/@vbuilder?_t=ZS-8zRx60Pc4J8&_r=1"
                target="_blank" // mở tab mới
                rel="noopener noreferrer" // bảo mật
              >
                <FaTiktok
                  className="w-6 h-5 text-white/80 hover:text-white cursor-pointer transition-colors"
                  style={{
                    width: 50,
                    height: 50,
                  }}
                />
              </a>

              <a
                href="https://youtube.com/@vbuilders_offical?feature=shared"
                target="_blank" // mở tab mới
                rel="noopener noreferrer" // bảo mật
              >
                <Youtube
                  className="w-6 h-6 text-white/80 hover:text-white cursor-pointer transition-colors"
                  style={{
                    width: 50,
                    height: 50,
                  }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-20 h-20 bg-white rounded-full animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>
    </div>
  );
}
