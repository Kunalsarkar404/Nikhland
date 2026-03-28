class Subscription {
  final String subscriptionId;
  final String userId;
  final String plan;
  final String status;
  final DateTime? currentPeriodStart;
  final DateTime? currentPeriodEnd;
  
  Subscription({
    required this.subscriptionId,
    required this.userId,
    required this.plan,
    required this.status,
    this.currentPeriodStart,
    this.currentPeriodEnd,
  });
  
  factory Subscription.fromJson(Map<String, dynamic> json) {
    return Subscription(
      subscriptionId: json['subscriptionId'] ?? '',
      userId: json['userId'] ?? '',
      plan: json['plan'] ?? 'free',
      status: json['status'] ?? 'inactive',
      currentPeriodStart: json['currentPeriodStart'] != null 
          ? DateTime.parse(json['currentPeriodStart']) 
          : null,
      currentPeriodEnd: json['currentPeriodEnd'] != null 
          ? DateTime.parse(json['currentPeriodEnd']) 
          : null,
    );
  }
  
  bool get isPremium => status == 'active' && plan != 'free';
  bool get isActive => status == 'active';
}
