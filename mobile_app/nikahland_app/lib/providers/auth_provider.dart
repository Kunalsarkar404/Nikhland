import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';
import '../services/auth_service.dart';

class AuthProvider with ChangeNotifier {
  final SharedPreferences _prefs;
  final AuthService _authService = AuthService();
  
  User? _user;
  String? _token;
  bool _isLoading = false;
  String? _error;
  
  AuthProvider(this._prefs) {
    _loadUserFromStorage();
  }
  
  // Getters
  User? get user => _user;
  String? get token => _token;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isAuthenticated => _user != null && _token != null;
  
  // Load user from storage
  Future<void> _loadUserFromStorage() async {
    final token = _prefs.getString('auth_token');
    final userId = _prefs.getString('user_id');
    final email = _prefs.getString('user_email');
    final name = _prefs.getString('user_name');
    
    if (token != null && userId != null && email != null && name != null) {
      _token = token;
      _user = User(
        id: userId,
        email: email,
        name: name,
      );
      notifyListeners();
    }
  }
  
  // Register
  Future<bool> register(String name, String email, String password, String gender) async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    
    try {
      final result = await _authService.register(name, email, password, gender);
      
      if (result['success'] == true) {
        final userData = result['user'];
        _user = User.fromJson(userData);
        _token = userData['id']; // Using user ID as token for now
        
        // Save to storage
        await _prefs.setString('auth_token', _token!);
        await _prefs.setString('user_id', _user!.id);
        await _prefs.setString('user_email', _user!.email);
        await _prefs.setString('user_name', _user!.name);
        
        _isLoading = false;
        notifyListeners();
        return true;
      } else {
        _error = result['error'] ?? 'Registration failed';
        _isLoading = false;
        notifyListeners();
        return false;
      }
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
  
  // Login
  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    
    try {
      final result = await _authService.login(email, password);
      
      if (result['success'] == true) {
        final userData = result['user'];
        _user = User.fromJson(userData);
        _token = userData['id'];
        
        await _prefs.setString('auth_token', _token!);
        await _prefs.setString('user_id', _user!.id);
        await _prefs.setString('user_email', _user!.email);
        await _prefs.setString('user_name', _user!.name);
        
        _isLoading = false;
        notifyListeners();
        return true;
      } else {
        _error = result['error'] ?? 'Login failed';
        _isLoading = false;
        notifyListeners();
        return false;
      }
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
  
  // Logout
  Future<void> logout() async {
    await _prefs.remove('auth_token');
    await _prefs.remove('user_id');
    await _prefs.remove('user_email');
    await _prefs.remove('user_name');
    
    _user = null;
    _token = null;
    notifyListeners();
  }
}
