"use client";
import { useState, useRef } from "react";
import Icon from "../atoms/Icon";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { ArrowUp } from "@/assets/Icons/Icons";

type VariantType = "primary" | "main" | "white" | "default" | "secondary" | "danger" | "blue";

interface CardProps {
  icon: React.ReactNode;
  title: string | number; 
  text: string;           
  trend?: string;        
  variant: VariantType;
}

export default function Card({ icon, title, text, trend, variant }: CardProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="flex items-center gap-4 bg-white overflow-hidden shadow-sm border border-gray-100 rounded-xl p-6 relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group"
    >

      <div
        className={`pointer-events-none blur-2xl rounded-full bg-gradient-to-r 
        from-blue-400 via-indigo-500 to-purple-500 w-[200px] h-[200px] absolute z-0 
        transition-opacity duration-500 ${visible ? 'opacity-40' : 'opacity-0'}`}
        style={{
          top: position.y - 100 + 'px',
          left: position.x - 100 + 'px',
        }}
      />


      <div
        className={`pointer-events-none absolute inset-0 rounded-xl border border-indigo-500 transition-opacity duration-500 z-0 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{

          maskImage: `radial-gradient(150px circle at ${position.x}px ${position.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(150px circle at ${position.x}px ${position.y}px, black, transparent)`,
        }}
      />
      

      <div className="relative z-10 flex items-center gap-4 w-full">
        <Icon variant={variant} size="xl" isRounded={true}>
          {icon}
        </Icon>
        
        <div className="flex flex-col gap-0.5">
          <Text variant="navey" size="md">
            {text}
          </Text>
          <Title variant="primary" size="lg">
            {title}
          </Title>
        </div>

        {trend && (
          <div className="absolute bottom-0 right-0 flex items-center gap-1 ds-text-secondary ds-bg-secondary-200 px-2.5 py-1 rounded-md text-xs font-semibold">
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>{trend}</span>
          </div>
        )}
      </div>
    </div>
  );
}