import 'package:flutter/material.dart';

class SearchProvider with ChangeNotifier {
  List _profiles = [];
  bool _isLoading = false;
  
  List get profiles => _profiles;
  bool get isLoading => _isLoading;
}
