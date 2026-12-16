import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { approvedHtml } from '../approved-html';
export default function DoableDemo(){return <SafeAreaView style={{flex:1,backgroundColor:'#FF963D'}}><View style={{flex:1}}><WebView source={{html:approvedHtml}} originWhitelist={['*']} javaScriptEnabled domStorageEnabled style={{flex:1,backgroundColor:'#FF963D'}} bounces={false} /></View></SafeAreaView>;}
