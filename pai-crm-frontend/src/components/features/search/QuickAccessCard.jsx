import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const QuickAccessCard = ({ icon: Icon, title, description, onClick, color, badge }) => (
  <motion.div
    whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
    whileTap={{ scale: 0.98 }}
    className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer border border-gray-100 hover:border-indigo-200 transition-all duration-300"
    onClick={onClick}
  >
    <div className={`p-6 border-l-4 ${color} relative`}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-bold text-lg text-gray-800">{title}</h4>
            {badge && <Badge variant="secondary" className="text-xs">{badge}</Badge>}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 transition-colors" />
      </div>
    </div>
  </motion.div>
);

export default QuickAccessCard;
