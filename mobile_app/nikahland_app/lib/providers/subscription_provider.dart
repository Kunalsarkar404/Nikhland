import 'package:flutter/material.dart';

class SubscriptionProvider with ChangeNotifier {
  String _plan = 'free';
  bool _isPremium = false;
  
  String get plan => _plan;
  bool get isPremium => _isPremium;
}
