class Profile {
  final String profileId;
  final String userId;
  final String name;
  final String email;
  final int age;
  final String gender;
  final String country;
  final String city;
  final String maritalStatus;
  final String education;
  final String profession;
  final String? height;
  final String? weight;
  final String? religion;
  final String? sect;
  final String? fatherOccupation;
  final String? motherOccupation;
  final String? siblings;
  final String? partnerRequirements;
  final String? aboutMe;
  final String? phone;
  final String? profileImage;
  final int? views;
  final int? likes;
  final DateTime? createdAt;
  final DateTime? updatedAt;
  
  Profile({
    required this.profileId,
    required this.userId,
    required this.name,
    required this.email,
    required this.age,
    required this.gender,
    required this.country,
    required this.city,
    required this.maritalStatus,
    required this.education,
    required this.profession,
    this.height,
    this.weight,
    this.religion,
    this.sect,
    this.fatherOccupation,
    this.motherOccupation,
    this.siblings,
    this.partnerRequirements,
    this.aboutMe,
    this.phone,
    this.profileImage,
    this.views,
    this.likes,
    this.createdAt,
    this.updatedAt,
  });
  
  factory Profile.fromJson(Map<String, dynamic> json) {
    return Profile(
      profileId: json['profileId'] ?? '',
      userId: json['userId'] ?? '',
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      age: json['age'] ?? 0,
      gender: json['gender'] ?? '',
      country: json['country'] ?? '',
      city: json['city'] ?? '',
      maritalStatus: json['maritalStatus'] ?? '',
      education: json['education'] ?? '',
      profession: json['profession'] ?? '',
      height: json['height']?.toString(),
      weight: json['weight']?.toString(),
      religion: json['religion'],
      sect: json['sect'],
      fatherOccupation: json['fatherOccupation'],
      motherOccupation: json['motherOccupation'],
      siblings: json['siblings'],
      partnerRequirements: json['partnerRequirements'],
      aboutMe: json['aboutMe'],
      phone: json['phone'],
      profileImage: json['profileImage'],
      views: json['views'] ?? 0,
      likes: json['likes'] ?? 0,
      createdAt: json['createdAt'] != null ? DateTime.parse(json['createdAt']) : null,
      updatedAt: json['updatedAt'] != null ? DateTime.parse(json['updatedAt']) : null,
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'profileId': profileId,
      'userId': userId,
      'name': name,
      'email': email,
      'age': age,
      'gender': gender,
      'country': country,
      'city': city,
      'maritalStatus': maritalStatus,
      'education': education,
      'profession': profession,
      'height': height,
      'weight': weight,
      'religion': religion,
      'sect': sect,
      'fatherOccupation': fatherOccupation,
      'motherOccupation': motherOccupation,
      'siblings': siblings,
      'partnerRequirements': partnerRequirements,
      'aboutMe': aboutMe,
      'phone': phone,
      'profileImage': profileImage,
    };
  }
}
