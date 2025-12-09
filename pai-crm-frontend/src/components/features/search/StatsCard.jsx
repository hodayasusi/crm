import React from "react";
import { motion } from "framer-motion";
import { Loader2, TrendingUp } from "lucide-react";

const StatsCard = ({ title, value, icon: Icon, color, trend, loading }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
  >
    {loading ? (
      <div className="flex items-center justify-center h-full min-h-[90px]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    ) : (
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">{trend}</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    )}
  </motion.div>
);

export default StatsCard;
