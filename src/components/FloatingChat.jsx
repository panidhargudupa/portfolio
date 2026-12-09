import { motion } from 'framer-motion'
import { whatsappUrl } from '../data/profile'
import WhatsAppIcon from './WhatsAppIcon'

export default function FloatingChat() {
  return (
    <motion.a
      className="float-chat"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 4, type: 'spring', stiffness: 260, damping: 18 }}
    >
      <WhatsAppIcon size={26} />
    </motion.a>
  )
}
