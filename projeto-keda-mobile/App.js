import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, ActivityIndicator, View, Text, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  const retryLoad = () => {
    setError(false);
    setLoading(true);
  };

  // Para web, usar interface melhorada
  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1976d2" />
        <View style={styles.centered}>
          <Text style={styles.title}>🏭 Keda Industrial</Text>
          <Text style={styles.subtitle}>Sistema de Gestão Industrial</Text>
          <Text style={styles.webNote}>Para melhor experiência, use o app mobile</Text>
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={() => window.open('https://web-production-7c77.up.railway.app', '_blank')}
          >
            <Text style={styles.buttonText}>🌐 Abrir Aplicação Web</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1976d2" />
      

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Erro de Conexão</Text>
          <Text style={styles.errorMessage}>
            Não foi possível carregar a aplicação. Verifique sua conexão com a internet e tente novamente.
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={retryLoad}>
            <Text style={styles.retryButtonText}>🔄 Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <WebView
            source={{ uri: 'https://web-production-7c77.up.railway.app' }}
            style={styles.webview}
            onLoad={handleLoad}
            onError={handleError}
            startInLoadingState={true}
            allowsBackForwardNavigationGestures={true}
            scalesPageToFit={false}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            injectedJavaScript={`
              (function() {
                const isTablet = window.innerWidth >= 768;
                const isLandscape = window.innerWidth > window.innerHeight;
                
                const style = document.createElement('style');
                
                if (isTablet && isLandscape) {
                  style.innerHTML = \`
                    .sidebar {
                      width: 280px !important;
                      height: 100vh !important;
                      position: fixed !important;
                      left: 0 !important;
                      top: 0 !important;
                      flex-direction: column !important;
                      background: linear-gradient(180deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      display: flex !important;
                      align-items: center !important;
                      box-shadow: 4px 0 15px rgba(0,0,0,0.1) !important;
                    }
                    
                    .logo-emp img {
                      width: 550px !important;
                      height: auto !important;
                      margin-top: -50px !important;
                      margin-bottom: -50px !important;
                      display: block !important;
                      margin-left: auto !important;
                      margin-right: auto !important;
                    }
                    
                    .logo-emp {
                      text-align: center !important;
                      width: 100% !important;
                      display: flex !important;
                      justify-content: center !important;
                      align-items: center !important;
                    }
                    
                    .menu {
                      list-style: none !important;
                      padding: 0 !important;
                      margin: 0 !important;
                      width: 100% !important;
                      flex-direction: column !important;
                    }
                    
                    .menu li {
                      width: 100% !important;
                    }
                    
                    .menu li a {
                      display: flex !important;
                      align-items: center !important;
                      padding: 18px 25px !important;
                      color: white !important;
                      font-weight: 600 !important;
                      font-size: 16px !important;
                      text-decoration: none !important;
                      transition: all 0.3s ease !important;
                      flex-direction: row !important;
                      border-radius: 0 25px 25px 0 !important;
                      margin-right: 20px !important;
                    }
                    
                    input, select, textarea {
                      width: 100% !important;
                      max-width: 100% !important;
                      padding: 15px !important;
                      border: 2px solid #e2e8f0 !important;
                      border-radius: 12px !important;
                      font-size: 16px !important;
                      background: white !important;
                      transition: all 0.3s ease !important;
                      box-sizing: border-box !important;
                      margin: 0 !important;
                    }
                    
                    /* CSS específico para campos de formulário ocuparem largura total */
                    .form-container input,
                    .form-container select,
                    .form-container textarea {
                      width: 100% !important;
                      max-width: 100% !important;
                      box-sizing: border-box !important;
                      margin: 0 !important;
                      padding: 15px !important;
                    }
                    
                    /* Grid responsivo para campos */
                    .form-row {
                      display: flex !important;
                      flex-wrap: wrap !important;
                      gap: 15px !important;
                      width: 100% !important;
                      margin-bottom: 15px !important;
                    }
                    
                    .form-row > div {
                      flex: 1 !important;
                      min-width: 200px !important;
                    }
                    
                    .menu li a:hover,
                    .menu li a.active {
                      background: rgba(255, 255, 255, 0.15) !important;
                      transform: translateX(10px) !important;
                    }
                    
                    .main-content {
                      margin-left: 300px !important;
                      padding: 30px !important;
                      min-height: 100vh !important;
                      width: calc(100% - 300px) !important;
                      background: #f8fafc !important;
                    }
                    
                    .header-machine {
                      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                      color: white !important;
                      padding: 25px 35px !important;
                      margin-bottom: 25px !important;
                      border-radius: 15px !important;
                      box-shadow: 0 8px 25px rgba(102,126,234,0.2) !important;
                    }
                    
                    .header-machine h1 {
                      font-size: 2rem !important;
                      margin: 0 !important;
                      font-weight: 700 !important;
                    }
                    
                    .tab-buttons {
                      display: grid !important;
                      grid-template-columns: repeat(4, 1fr) !important;
                      gap: 15px !important;
                      margin-bottom: 25px !important;
                      padding: 0 !important;
                    }
                    
                    .tab-btn {
                      background: white !important;
                      color: #1f3b7a !important;
                      border: 2px solid #e2e8f0 !important;
                      border-radius: 12px !important;
                      padding: 18px 15px !important;
                      font-size: 15px !important;
                      font-weight: 600 !important;
                      text-align: center !important;
                      cursor: pointer !important;
                      transition: all 0.3s ease !important;
                      box-shadow: 0 2px 8px rgba(0,0,0,0.05) !important;
                    }
                    
                    .tab-btn:hover {
                      transform: translateY(-2px) !important;
                      box-shadow: 0 4px 15px rgba(31,59,122,0.15) !important;
                      border-color: #1f3b7a !important;
                    }
                    
                    .tab-btn.active {
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      border-color: #1f3b7a !important;
                      box-shadow: 0 6px 20px rgba(31,59,122,0.3) !important;
                      transform: translateY(-2px) !important;
                    }
                    
                    .table-container {
                      background: white !important;
                      border-radius: 15px !important;
                      padding: 30px !important;
                      margin-bottom: 25px !important;
                      box-shadow: 0 4px 15px rgba(0,0,0,0.08) !important;
                    }
                    
                    .table-header {
                      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                      color: white !important;
                      padding: 20px !important;
                      margin: -30px -30px 25px -30px !important;
                      border-radius: 15px 15px 0 0 !important;
                      font-weight: 600 !important;
                      font-size: 1.2rem !important;
                      text-align: center !important;
                    }
                    
                    .admin-form {
                      display: grid !important;
                      grid-template-columns: 1fr 1fr !important;
                      gap: 20px !important;
                      align-items: end !important;
                    }
                    
                    .admin-form label {
                      display: block !important;
                      margin-bottom: 8px !important;
                      font-weight: 600 !important;
                      color: #374151 !important;
                      font-size: 14px !important;
                    }
                    
                    .admin-form input[type="text"],
                    .admin-form input[type="email"],
                    .admin-form input[type="password"],
                    .admin-form input[type="file"],
                    .admin-form select,
                    .admin-form textarea {
                      width: 100% !important;
                      font-size: 15px !important;
                      padding: 12px 16px !important;
                      margin-bottom: 0 !important;
                      border: 2px solid #e2e8f0 !important;
                      border-radius: 10px !important;
                      background: #f8fafc !important;
                      transition: all 0.3s ease !important;
                    }
                    
                    .admin-form input:focus,
                    .admin-form select:focus,
                    .admin-form textarea:focus {
                      border-color: #667eea !important;
                      background: white !important;
                      box-shadow: 0 0 0 3px rgba(102,126,234,0.1) !important;
                      outline: none !important;
                    }
                    
                    .admin-form button,
                    .admin-form input[type="submit"] {
                      grid-column: 1 / -1 !important;
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      border: none !important;
                      border-radius: 12px !important;
                      padding: 15px 30px !important;
                      font-size: 16px !important;
                      font-weight: 600 !important;
                      cursor: pointer !important;
                      margin-top: 15px !important;
                      box-shadow: 0 4px 15px rgba(31,59,122,0.3) !important;
                      transition: all 0.3s ease !important;
                    }
                    
                    .admin-form button:hover,
                      color: white !important;
                      padding: 20px 18px !important;
                      font-size: 15px !important;
                      font-weight: 700 !important;
                      text-align: left !important;
                      text-transform: uppercase !important;
                      letter-spacing: 0.5px !important;
                      border: none !important;
                      position: sticky !important;
                      top: 0 !important;
                      z-index: 10 !important;
                    }
                    
                    table th:first-child,
                    .custom-table th:first-child {
                      border-top-left-radius: 12px !important;
                    }
                    
                    table th:last-child,
                    .custom-table th:last-child {
                      border-top-right-radius: 12px !important;
                    }
                    
                    table td,
                    .custom-table td {
                      padding: 18px !important;
                      border-bottom: 1px solid #e2e8f0 !important;
                      font-size: 15px !important;
                      vertical-align: middle !important;
                      color: #374151 !important;
                      line-height: 1.5 !important;
                      border-left: none !important;
                      border-right: none !important;
                    }
                    
                    table tr:nth-child(even),
                    .custom-table tr:nth-child(even) {
                      background: linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%) !important;
                    }
                    
                    table tr:hover,
                    .custom-table tr:hover {
                      background: linear-gradient(90deg, #dbeafe 0%, #bfdbfe 100%) !important;
                      transform: translateY(-1px) !important;
                      box-shadow: 0 2px 8px rgba(59,130,246,0.15) !important;
                      transition: all 0.2s ease !important;
                    }
                    
                    table tr:last-child td:first-child,
                    .custom-table tr:last-child td:first-child {
                      border-bottom-left-radius: 12px !important;
                    }
                    
                    table tr:last-child td:last-child,
                    .custom-table tr:last-child td:last-child {
                      border-bottom-right-radius: 12px !important;
                    }
                    
                    table tr:last-child td,
                    .custom-table tr:last-child td {
                      border-bottom: none !important;
                    }
                    
                    /* Campos de visualização melhorados */
                    .form-group,
                    .field-container {
                      margin-bottom: 25px !important;
                      position: relative !important;
                    }
                    
                    .form-group label,
                    .field-container label {
                      display: block !important;
                      margin-bottom: 10px !important;
                      font-weight: 700 !important;
                      color: #1f3b7a !important;
                      font-size: 15px !important;
                      text-transform: uppercase !important;
                      letter-spacing: 0.5px !important;
                    }
                    
                    .form-control,
                    .field-display,
                    input[type="text"]:not(.admin-form input),
                    input[type="email"]:not(.admin-form input),
                    input[type="password"]:not(.admin-form input),
                    select:not(.admin-form select),
                    textarea:not(.admin-form textarea) {
                      width: 100% !important;
                      padding: 16px 20px !important;
                      font-size: 16px !important;
                      border: 2px solid #e2e8f0 !important;
                      border-radius: 12px !important;
                      background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%) !important;
                      color: #374151 !important;
                      transition: all 0.3s ease !important;
                      box-shadow: inset 0 2px 4px rgba(0,0,0,0.02) !important;
                    }
                    
                    .form-control:focus,
                    input:focus:not(.admin-form input),
                    select:focus:not(.admin-form select),
                    textarea:focus:not(.admin-form textarea) {
                      border-color: #3b82f6 !important;
                      background: white !important;
                      box-shadow: 0 0 0 4px rgba(59,130,246,0.1), inset 0 2px 4px rgba(0,0,0,0.02) !important;
                      outline: none !important;
                      transform: translateY(-1px) !important;
                    }
                    
                    /* Campos de exibição (read-only) */
                    .display-field,
                    .readonly-field {
                      background: linear-gradient(145deg, #f1f5f9 0%, #e2e8f0 100%) !important;
                      border: 2px solid #cbd5e1 !important;
                      color: #64748b !important;
                      cursor: not-allowed !important;
                      font-weight: 500 !important;
                    }
                    
                    /* Indicadores visuais para diferentes tipos de campo */
                    .required-field::after {
                      content: " *" !important;
                      color: #ef4444 !important;
                      font-weight: bold !important;
                    }
                    
                    .optional-field {
                      opacity: 0.8 !important;
                    }
                    
                    /* Melhor espaçamento em containers de tabela */
                    .table-wrapper {
                      background: white !important;
                      border-radius: 16px !important;
                      padding: 25px !important;
                      margin: 20px 0 !important;
                      box-shadow: 0 6px 25px rgba(0,0,0,0.08) !important;
                      border: 1px solid #e2e8f0 !important;
                    }
                    
                    .table-title {
                      font-size: 1.4rem !important;
                      font-weight: 700 !important;
                      color: #1f3b7a !important;
                      margin-bottom: 20px !important;
                      padding-bottom: 15px !important;
                      border-bottom: 3px solid #e2e8f0 !important;
                      text-transform: uppercase !important;
                      letter-spacing: 1px !important;
                    }
                    
                    /* Botões de ação melhorados */
                    .btn {
                      padding: 10px 16px !important;
                      font-size: 13px !important;
                      margin: 3px !important;
                      border-radius: 8px !important;
                      border: none !important;
                      cursor: pointer !important;
                      font-weight: 500 !important;
                      transition: all 0.3s ease !important;
                      display: inline-flex !important;
                      align-items: center !important;
                      gap: 5px !important;
                    }
                    
                    .btn:hover {
                      transform: translateY(-1px) !important;
                      box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
                    }
                    
                    .btn-warning {
                      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
                      color: white !important;
                    }
                    
                    .btn-danger {
                      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;
                      color: white !important;
                    }
                    
                    .btn-primary {
                      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;
                      color: white !important;
                    }
                  \`;
                } else {
                  // Layout mobile para telefones e tablets em modo vertical
                  style.innerHTML = \`
                    /* Reset para mobile */
                    * {
                      box-sizing: border-box;
                    }
                    
                    /* Layout mobile responsivo */
                    .sidebar {
                      width: 100% !important;
                      height: auto !important;
                      position: static !important;
                      flex-direction: column !important;
                      padding: 10px !important;
                      min-height: auto !important;
                    }
                    
                    .logo-emp {
                      text-align: center !important;
                      margin: 10px 0 !important;
                    }
                    
                    .logo-emp img {
                      width: 120px !important;
                      height: auto !important;
                      max-width: 120px !important;
                      margin: 0 !important;
                    }
                    
                    .menu {
                      display: flex !important;
                      flex-direction: row !important;
                      justify-content: space-around !important;
                      flex-wrap: wrap !important;
                      padding: 0 !important;
                      margin: 0 !important;
                    }
                    
                    .menu li {
                      flex: 1 !important;
                      min-width: 100px !important;
                      margin: 5px !important;
                    }
                    
                    .menu li a {
                      display: flex !important;
                      flex-direction: column !important;
                      align-items: center !important;
                      padding: 10px 5px !important;
                      font-size: 12px !important;
                      text-align: center !important;
                      border-radius: 8px !important;
                    }
                    
                    .menu li a .icon {
                      width: 30px !important;
                      height: 30px !important;
                      margin: 0 0 5px 0 !important;
                    }
                    
                    .main-content {
                      margin-left: 0 !important;
                      padding: 10px !important;
                      width: 100% !important;
                    }
                    
                    /* Tabelas responsivas - ocupando toda largura */
                    .table-responsive {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      width: 100% !important;
                      margin: 0 !important;
                    }
                    
                    table {
                      width: 100% !important;
                      max-width: 100% !important;
                      font-size: 14px !important;
                      border-collapse: separate !important;
                      border-spacing: 0 !important;
                      background: white !important;
                      border-radius: 12px !important;
                      overflow: hidden !important;
                      box-shadow: 0 6px 20px rgba(31,59,122,0.15) !important;
                      margin: 10px 0 !important;
                    }
                    
                    /* Tabela específica para receitas - melhor visibilidade */
                    .receitas-table,
                    table[data-section="receitas"] {
                      font-size: 15px !important;
                      border-radius: 15px !important;
                    }
                    
                    table th {
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      padding: 16px 12px !important;
                      font-size: 14px !important;
                      font-weight: 700 !important;
                      text-transform: uppercase !important;
                      letter-spacing: 0.5px !important;
                      text-align: center !important;
                      border: none !important;
                    }
                    
                    table td {
                      padding: 14px 10px !important;
                      font-size: 14px !important;
                      text-align: center !important;
                      border-bottom: 1px solid #e2e8f0 !important;
                      vertical-align: middle !important;
                      word-wrap: break-word !important;
                      border-left: none !important;
                      border-right: none !important;
                    }
                    
                    table tr:nth-child(even) {
                      background: linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%) !important;
                    }
                    
                    table tr:hover {
                      background: linear-gradient(90deg, #dbeafe 0%, #bfdbfe 100%) !important;
                      transform: scale(1.01) !important;
                      box-shadow: 0 4px 12px rgba(59,130,246,0.2) !important;
                      transition: all 0.2s ease !important;
                    }
                    
                    table tr:last-child td {
                      border-bottom: none !important;
                    }
                    
                    /* Formulários mobile */
                    .admin-form input,
                    .admin-form select,
                    .admin-form textarea,
                    input[type="text"],
                    input[type="email"],
                    input[type="password"],
                    input[type="file"],
                    select,
                    textarea {
                      width: 100% !important;
                      font-size: 16px !important;
                      padding: 12px !important;
                      margin-bottom: 10px !important;
                      border-radius: 8px !important;
                    }
                    
                    /* Botões mobile */
                    .btn {
                      padding: 10px 15px !important;
                      font-size: 14px !important;
                      margin: 3px !important;
                      border-radius: 6px !important;
                      min-width: 80px !important;
                    }
                    
                    .header-machine {
                      padding: 15px !important;
                      margin-bottom: 15px !important;
                      border-radius: 8px !important;
                    }
                    
                    .header-machine h1 {
                      font-size: 1.4rem !important;
                      margin: 0 !important;
                    }
                    
                    .nav-tabs {
                      flex-wrap: wrap !important;
                      border-bottom: 1px solid #dee2e6 !important;
                    }
                    
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      padding: 25px 20px !important;
                      margin: -10px -10px 15px -10px !important;
                      border-radius: 0 0 25px 25px !important;
                      box-shadow: 0 8px 25px rgba(31,59,122,0.3) !important;
                      text-align: center !important;
                      position: relative !important;
                      overflow: hidden !important;
                    }
                    
                    .header-machine::before {
                      content: '' !important;
                      position: absolute !important;
                      top: 0 !important;
                      left: 0 !important;
                      right: 0 !important;
                      bottom: 0 !important;
                      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>') !important;
                      pointer-events: none !important;
                    }
                    
                    .header-machine h1 {
                      font-size: 1.8rem !important;
                      margin: 0 !important;
                      font-weight: 800 !important;
                      text-shadow: 0 2px 4px rgba(0,0,0,0.3) !important;
                      position: relative !important;
                      z-index: 1 !important;
                    }
                    
                    /* Abas em layout vertical otimizado */
                    .tab-buttons {
                      display: flex !important;
                      flex-direction: column !important;
                      gap: 8px !important;
                      margin-bottom: 20px !important;
                      padding: 0 5px !important;
                    }
                    
                    .tab-btn {
                      background: white !important;
                      color: #1f3b7a !important;
                      border: none !important;
                      border-radius: 15px !important;
                      padding: 18px 20px !important;
                      font-size: 16px !important;
                      font-weight: 700 !important;
                      text-align: center !important;
                      cursor: pointer !important;
                      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                      box-shadow: 0 4px 15px rgba(0,0,0,0.08) !important;
                      position: relative !important;
                      overflow: hidden !important;
                    }
                    
                    .tab-btn::before {
                      content: '' !important;
                      position: absolute !important;
                      top: 0 !important;
                      left: -100% !important;
                      width: 100% !important;
                      height: 100% !important;
                      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent) !important;
                      transition: left 0.5s !important;
                    }
                    
                    .tab-btn:hover::before {
                      left: 100% !important;
                    }
                    
                    .tab-btn:active {
                      transform: scale(0.98) !important;
                    }
                    
                    .tab-btn.active {
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      box-shadow: 0 8px 25px rgba(31,59,122,0.4) !important;
                      transform: translateY(-2px) !important;
                    }
                    
                    /* Containers com design premium */
                    .table-container,
                    .form-container {
                      background: white !important;
                      border-radius: 20px !important;
                      padding: 25px 20px !important;
                      margin: 0 0 20px 0 !important;
                      box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
                      border: 1px solid rgba(31,59,122,0.1) !important;
                      position: relative !important;
                      overflow: hidden !important;
                      width: 100% !important;
                    }
                    
                    .table-container::before,
                    .form-container::before {
                      content: '' !important;
                      position: absolute !important;
                      top: 0 !important;
                      left: 0 !important;
                      right: 0 !important;
                      height: 4px !important;
                      background: linear-gradient(90deg, #1f3b7a, #2c5aa0, #667eea) !important;
                    }
                    
                    .table-header {
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      padding: 20px !important;
                      margin: -25px -20px 25px -20px !important;
                      border-radius: 20px 20px 0 0 !important;
                      font-weight: 700 !important;
                      font-size: 1.2rem !important;
                      text-align: center !important;
                      text-transform: uppercase !important;
                      letter-spacing: 1px !important;
                      box-shadow: 0 4px 15px rgba(31,59,122,0.2) !important;
                    }
                    
                    /* Formulários mobile premium */
                    .admin-form {
                      display: block !important;
                      background: transparent !important;
                    }
                    
                    .admin-form .form-group {
                      margin-bottom: 20px !important;
                      position: relative !important;
                    }
                    
                    .admin-form label {
                      display: block !important;
                      margin-bottom: 8px !important;
                      font-weight: 700 !important;
                      color: #1f3b7a !important;
                      font-size: 15px !important;
                      text-transform: uppercase !important;
                      letter-spacing: 0.5px !important;
                    }
                    
                    .admin-form input[type="text"],
                    .admin-form input[type="email"],
                    .admin-form input[type="password"],
                    .admin-form input[type="file"],
                    .admin-form select,
                    .admin-form textarea {
                      width: 100% !important;
                      font-size: 16px !important;
                      padding: 18px 20px !important;
                      margin-bottom: 0 !important;
                      border: 2px solid #e2e8f0 !important;
                      border-radius: 15px !important;
                      background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%) !important;
                      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                      box-shadow: inset 0 2px 4px rgba(0,0,0,0.05) !important;
                    }
                    
                    .admin-form input:focus,
                    .admin-form select:focus,
                    .admin-form textarea:focus {
                      border-color: #3b82f6 !important;
                      background: white !important;
                      box-shadow: 0 0 0 4px rgba(59,130,246,0.1), inset 0 2px 4px rgba(0,0,0,0.05) !important;
                      outline: none !important;
                      transform: translateY(-2px) !important;
                    }
                    
                    .admin-form button,
                    .admin-form input[type="submit"] {
                      width: 100% !important;
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      border: none !important;
                      border-radius: 15px !important;
                      padding: 18px 20px !important;
                      font-size: 17px !important;
                      font-weight: 700 !important;
                      cursor: pointer !important;
                      margin-top: 15px !important;
                      box-shadow: 0 8px 25px rgba(31,59,122,0.3) !important;
                      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                      text-transform: uppercase !important;
                      letter-spacing: 1px !important;
                    }
                    
                    .admin-form button:hover,
                    .admin-form input[type="submit"]:hover {
                      transform: translateY(-3px) !important;
                      box-shadow: 0 12px 35px rgba(31,59,122,0.4) !important;
                    }
                    
                    .admin-form button:active,
                    .admin-form input[type="submit"]:active {
                      transform: translateY(-1px) !important;
                      box-shadow: 0 6px 20px rgba(31,59,122,0.3) !important;
                    }
                    
                    /* Botões de ação otimizados para mobile vertical */
                    .btn {
                      padding: 14px 18px !important;
                      font-size: 15px !important;
                      margin: 3px 2px !important;
                      border-radius: 12px !important;
                      border: none !important;
                      cursor: pointer !important;
                      font-weight: 700 !important;
                      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                      display: inline-flex !important;
                      align-items: center !important;
                      justify-content: center !important;
                      min-width: 90px !important;
                      min-height: 44px !important;
                      box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
                      text-transform: uppercase !important;
                      letter-spacing: 0.5px !important;
                      white-space: nowrap !important;
                    }
                    
                    .btn:active {
                      transform: translateY(1px) scale(0.98) !important;
                      box-shadow: 0 2px 6px rgba(0,0,0,0.2) !important;
                    }
                    
                    .btn-warning {
                      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
                      color: white !important;
                      box-shadow: 0 4px 12px rgba(245,158,11,0.3) !important;
                    }
                    
                    .btn-warning:hover {
                      box-shadow: 0 6px 16px rgba(245,158,11,0.4) !important;
                      transform: translateY(-1px) !important;
                    }
                    
                    .btn-danger {
                      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;
                      color: white !important;
                      box-shadow: 0 4px 12px rgba(239,68,68,0.3) !important;
                    }
                    
                    .btn-danger:hover {
                      box-shadow: 0 6px 16px rgba(239,68,68,0.4) !important;
                      transform: translateY(-1px) !important;
                    }
                    
                    .btn-primary {
                      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;
                      color: white !important;
                      box-shadow: 0 4px 12px rgba(59,130,246,0.3) !important;
                    }
                    
                    .btn-primary:hover {
                      box-shadow: 0 6px 16px rgba(59,130,246,0.4) !important;
                      transform: translateY(-1px) !important;
                    }
                    
                    /* Container de botões com scroll horizontal */
                    .action-buttons,
                    .btn-group {
                      display: flex !important;
                      flex-wrap: nowrap !important;
                      gap: 6px !important;
                      justify-content: flex-start !important;
                      align-items: center !important;
                      margin: 8px 0 !important;
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      padding: 4px 8px !important;
                      scroll-behavior: smooth !important;
                    }
                    
                    .action-buttons::-webkit-scrollbar,
                    .btn-group::-webkit-scrollbar {
                      height: 3px !important;
                    }
                    
                    .action-buttons::-webkit-scrollbar-track,
                    .btn-group::-webkit-scrollbar-track {
                      background: rgba(0,0,0,0.05) !important;
                      border-radius: 2px !important;
                    }
                    
                    .action-buttons::-webkit-scrollbar-thumb,
                    .btn-group::-webkit-scrollbar-thumb {
                      background: rgba(31,59,122,0.2) !important;
                      border-radius: 2px !important;
                    }
                    
                    .action-buttons::-webkit-scrollbar-thumb:hover,
                    .btn-group::-webkit-scrollbar-thumb:hover {
                      background: rgba(31,59,122,0.4) !important;
                    }
                    
                    /* Tabelas com scroll horizontal melhorado */
                    .table-responsive {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      margin: 0 -10px !important;
                      padding: 0 10px !important;
                      border-radius: 15px !important;
                    }
                    
                    /* Células de ação com scroll horizontal */
                    table td:last-child,
                    .custom-table td:last-child {
                      min-width: 200px !important;
                      text-align: center !important;
                      padding: 12px 8px !important;
                      white-space: nowrap !important;
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                    }
                    
                    /* Container scrollável para botões de ação */
                    .action-buttons-container {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      padding: 4px 0 !important;
                      margin: 0 -8px !important;
                    }
                    
                    .action-buttons-container::-webkit-scrollbar {
                      height: 4px !important;
                    }
                    
                    .action-buttons-container::-webkit-scrollbar-track {
                      background: rgba(0,0,0,0.1) !important;
                      border-radius: 2px !important;
                    }
                    
                    .action-buttons-container::-webkit-scrollbar-thumb {
                      background: rgba(31,59,122,0.3) !important;
                      border-radius: 2px !important;
                    }
                    
                    .action-buttons-container::-webkit-scrollbar-thumb:hover {
                      background: rgba(31,59,122,0.5) !important;
                    }
                    
                    /* Botões menores para tabelas compactas */
                    table .btn,
                    .table-responsive .btn {
                      padding: 10px 14px !important;
                      font-size: 13px !important;
                      min-width: 70px !important;
                      min-height: 40px !important;
                      margin: 2px 1px !important;
                    }
                    
                    /* Melhor espaçamento em telas muito pequenas */
                    @media (max-width: 380px) {
                      .btn {
                        padding: 12px 14px !important;
                        font-size: 13px !important;
                        min-width: 75px !important;
                      }
                      
                      table .btn,
                      .table-responsive .btn {
                        padding: 8px 10px !important;
                        font-size: 12px !important;
                        min-width: 60px !important;
                        min-height: 36px !important;
                      }
                      
                      table td:last-child,
                      .custom-table td:last-child {
                        min-width: 160px !important;
                      }
                    }
                    
                    /* Scroll horizontal para tabelas grandes */
                    .table-responsive {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      margin: 0 -20px !important;
                      padding: 0 20px !important;
                    }
                    
                    /* Modal melhorado */
                    .modal-content {
                      border-radius: 12px !important;
                      max-height: 90vh !important;
                      overflow-y: auto !important;
                    }
                    
                    /* Ajustes para telas muito pequenas */
                    @media screen and (max-width: 400px) {
                      .tab-buttons {
                        grid-template-columns: 1fr !important;
                      }
                      
                      .tab-btn {
                        padding: 12px 8px !important;
                        font-size: 13px !important;
                      }
                      
                      .header-machine {
                        padding: 15px !important;
                      }
                      
                      .header-machine h1 {
                        font-size: 1.3rem !important;
                      }
                    }
                  \`;
                }
                
                document.head.appendChild(style);
                
                // Forçar reflow
                document.body.style.display = 'none';
                document.body.offsetHeight;
                document.body.style.display = '';
                
                // Listener para mudanças de orientação
                window.addEventListener('orientationchange', function() {
                  setTimeout(function() {
                    location.reload();
                  }, 500);
                });
              })();
              true;
            `}
          />
          {loading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#1976d2" />
              <Text style={styles.loadingText}>Carregando Keda Industrial...</Text>
              <Text style={styles.loadingSubtext}>Aguarde um momento</Text>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  // Header melhorado
  header: {
    backgroundColor: '#1976d2',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#e3f2fd',
  },

  // WebView
  webview: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // Loading melhorado
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#1976d2',
    fontWeight: '600',
  },
  loadingSubtext: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
  },

  // Tela de erro melhorada
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f5f5f5',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
    marginBottom: 10,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  retryButton: {
    backgroundColor: '#1976d2',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Web Platform
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  webNote: {
    fontSize: 14,
    color: '#999',
    marginBottom: 30,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#1976d2',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});