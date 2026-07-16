import type { ComponentType } from "react";
import {
  LuClock, LuMedal, LuDumbbell, LuSparkles, LuTarget, LuActivity,
  LuApple, LuUsers, LuFlame, LuZap, LuTrophy, LuHeart, LuGraduationCap,
  LuShieldCheck, LuPhone, LuMessageCircle, LuInstagram, LuFacebook,
  LuYoutube, LuArrowRight, LuArrowDown, LuStar, LuMenu, LuX, LuCheck,
  LuMapPin, LuMail, LuChevronDown, LuSend,
} from "react-icons/lu";
import { cn } from "../../lib/utils";

const map: Record<string, ComponentType<{ className?: string; size?: number }>> = {
  Clock: LuClock, Medal: LuMedal, Dumbbell: LuDumbbell, Sparkles: LuSparkles,
  Target: LuTarget, Activity: LuActivity, Apple: LuApple, Users: LuUsers,
  Flame: LuFlame, Zap: LuZap, Trophy: LuTrophy, Heart: LuHeart,
  GraduationCap: LuGraduationCap, ShieldCheck: LuShieldCheck, Phone: LuPhone,
  MessageCircle: LuMessageCircle, Instagram: LuInstagram, Facebook: LuFacebook,
  Youtube: LuYoutube, ArrowRight: LuArrowRight, ArrowDown: LuArrowDown,
  Star: LuStar, Menu: LuMenu, X: LuX, Check: LuCheck, MapPin: LuMapPin,
  Mail: LuMail, ChevronDown: LuChevronDown, Send: LuSend,
};

export function Icon({
  name,
  className,
  size,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const C = map[name] ?? LuSparkles;
  return <C className={cn(className)} size={size} />;
}
