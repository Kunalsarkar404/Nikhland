class User {
  final String id;
  final String email;
  final String name;
  final String? image;
  final String? gender;
  
  User({
    required this.id,
    required this.email,
    required this.name,
    this.image,
    this.gender,
  });
  
  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'] ?? json['userId'] ?? '',
      email: json['email'] ?? '',
      name: json['name'] ?? '',
      image: json['image'],
      gender: json['gender'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'name': name,
      'image': image,
      'gender': gender,
    };
  }
}
