
import { motion } from 'framer-motion'

export default function Button({
  children,
  onClick,
  className = '',
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`rounded-full px-6 py-3 font-semibold text-white
        bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500
        shadow-lg shadow-blue-500/20 transition-shadow
        hover:shadow-blue-500/40 ${className}`}
    >
      {children}
    </motion.button>
  )
}
