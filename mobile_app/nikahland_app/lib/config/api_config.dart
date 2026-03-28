class ApiConfig {
  // Base URL - Change this to your actual backend URL
  static const String baseUrl = 'https://deen-connect-17.preview.emergentagent.com';
  static const String apiUrl = '$baseUrl/api';
  
  // API Endpoints
  static const String register = '$apiUrl/auth/register';
  static const String login = '$baseUrl/api/auth/callback/credentials';
  static const String googleAuth = '$baseUrl/api/auth/signin/google';
  
  // Profile Endpoints
  static const String createProfile = '$apiUrl/profiles';
  static String getProfileByUserId(String userId) => '$apiUrl/profiles/user/$userId';
  static String getProfileById(String profileId) => '$apiUrl/profiles/$profileId';
  
  // Search Endpoints
  static const String search = '$apiUrl/search';
  
  // Interest Endpoints
  static const String sendInterest = '$apiUrl/interests';
  static String getReceivedInterests(String userId) => '$apiUrl/interests/received/$userId';
  static String getSentInterests(String userId) => '$apiUrl/interests/sent/$userId';
  static String updateInterestStatus(String interestId) => '$apiUrl/interests/$interestId';
  
  // Shortlist Endpoints
  static const String addToShortlist = '$apiUrl/shortlist';
  static String getShortlist(String userId) => '$apiUrl/shortlist/$userId';
  static const String removeFromShortlist = '$apiUrl/shortlist';
  
  // Payment Endpoints
  static const String createCheckout = '$apiUrl/payments/checkout';
  static String getPaymentStatus(String sessionId) => '$apiUrl/payments/status/$sessionId';
  
  // Subscription Endpoints
  static String getUserSubscription(String userId) => '$apiUrl/subscriptions/user/$userId';
  
  // Cloudinary
  static const String cloudinarySignature = '$apiUrl/cloudinary/signature';
  
  // Timeout
  static const Duration timeout = Duration(seconds: 30);
}
