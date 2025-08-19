import { motion } from "framer-motion";

export default function SplashScreen() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-white"
      >
        StockHive Dashboard
      </motion.div>
    </div>
  );
}
