export function generateWhatsAppMessage(profile) {
  const message = `
🆕 *New NikahLand Profile Registration*

📋 *Personal Information*
👤 Name: ${profile.name}
📧 Email: ${profile.email}
🎂 Age: ${profile.age}
⚧ Gender: ${profile.gender}
🌍 Country: ${profile.country}
🏙️ City: ${profile.city}

📚 *Education & Work*
🎓 Education: ${profile.education}
💼 Profession: ${profile.profession}

👨‍👩‍👧‍👦 *Family Details*
👔 Father's Occupation: ${profile.fatherOccupation || 'N/A'}
👗 Mother's Occupation: ${profile.motherOccupation || 'N/A'}
👫 Siblings: ${profile.siblings || 'N/A'}

💑 *Partner Requirements*
${profile.partnerRequirements || 'Not specified'}

🔗 *Profile Link*
${process.env.NEXT_PUBLIC_BASE_URL}/profile/${profile.id}

⏰ *Registered:* ${new Date().toLocaleString()}
  `.trim()

  return encodeURIComponent(message)
}

export function getWhatsAppLink(message) {
  const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER?.replace(/[^0-9]/g, '') || '923001234567'
  return `https://wa.me/${adminNumber}?text=${message}`
}
