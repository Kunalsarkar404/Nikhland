import 'package:flutter/material.dart';
import '../models/profile.dart';

class ProfileProvider with ChangeNotifier {
  Profile? _currentProfile;
  bool _isLoading = false;
  String? _error;
  
  Profile? get currentProfile => _currentProfile;
  bool get isLoading => _isLoading;
  String? get error => _error;
  
  Future<void> createProfile(Map<String, dynamic> data) async {
    _isLoading = true;
    notifyListeners();
    
    try {
      // API call would go here
      await Future.delayed(const Duration(seconds: 1));
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }
}
