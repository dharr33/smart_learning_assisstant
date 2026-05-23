export interface Translation {
  languageSettings: string
  currentLanguage: string
  testVoice: string
  indianLanguages: string
  international: string
  voiceCommands: string
  changeLanguageTo: string
  languageChanged: string
  selectLanguage: string
  voiceTest: string
  languageTest: string
  directions: {
    selectLanguage: string
    testVoice: string
    useVoiceCommands: string
    pressButton: string
  }
}

export const translations: { [key: string]: Translation } = {
  "en-US": {
    languageSettings: "Language Settings",
    currentLanguage: "Current Language",
    testVoice: "Test Voice",
    indianLanguages: "Indian Languages",
    international: "International",
    voiceCommands: "Voice Commands for Language Change:",
    changeLanguageTo: "Change language to",
    languageChanged: "Language changed to",
    selectLanguage: "Select Language",
    voiceTest: "Voice Test",
    languageTest: "Language Test",
    directions: {
      selectLanguage: "Select a language from the options below. You can also use voice commands to change the language.",
      testVoice: "Click the test voice button to hear how the selected language sounds.",
      useVoiceCommands: "You can say 'Change language to [language name]' to switch languages using voice commands.",
      pressButton: "Press any language button to select it, or use voice commands to change the language."
    }
  },
  "hi-IN": {
    languageSettings: "भाषा सेटिंग्स",
    currentLanguage: "वर्तमान भाषा",
    testVoice: "आवाज़ का परीक्षण",
    indianLanguages: "भारतीय भाषाएं",
    international: "अंतर्राष्ट्रीय",
    voiceCommands: "भाषा परिवर्तन के लिए आवाज़ कमांड:",
    changeLanguageTo: "भाषा बदलें",
    languageChanged: "भाषा बदल दी गई",
    selectLanguage: "भाषा चुनें",
    voiceTest: "आवाज़ परीक्षण",
    languageTest: "भाषा परीक्षण",
    directions: {
      selectLanguage: "नीचे दिए गए विकल्पों में से एक भाषा चुनें। आप भाषा बदलने के लिए आवाज़ कमांड का भी उपयोग कर सकते हैं।",
      testVoice: "चयनित भाषा कैसी लगती है सुनने के लिए आवाज़ परीक्षण बटन पर क्लिक करें।",
      useVoiceCommands: "आप भाषा बदलने के लिए 'भाषा बदलें [भाषा का नाम]' कह सकते हैं।",
      pressButton: "भाषा चुनने के लिए किसी भी भाषा बटन को दबाएं, या भाषा बदलने के लिए आवाज़ कमांड का उपयोग करें।"
    }
  },
  "bn-IN": {
    languageSettings: "ভাষা সেটিংস",
    currentLanguage: "বর্তমান ভাষা",
    testVoice: "কণ্ঠস্বর পরীক্ষা",
    indianLanguages: "ভারতীয় ভাষা",
    international: "আন্তর্জাতিক",
    voiceCommands: "ভাষা পরিবর্তনের জন্য কণ্ঠ কমান্ড:",
    changeLanguageTo: "ভাষা পরিবর্তন করুন",
    languageChanged: "ভাষা পরিবর্তন করা হয়েছে",
    selectLanguage: "ভাষা নির্বাচন করুন",
    voiceTest: "কণ্ঠস্বর পরীক্ষা",
    languageTest: "ভাষা পরীক্ষা",
    directions: {
      selectLanguage: "নীচের বিকল্পগুলি থেকে একটি ভাষা নির্বাচন করুন। আপনি ভাষা পরিবর্তনের জন্য কণ্ঠ কমান্ডও ব্যবহার করতে পারেন।",
      testVoice: "নির্বাচিত ভাষা কেমন শোনায় তা শুনতে কণ্ঠস্বর পরীক্ষা বোতামে ক্লিক করুন।",
      useVoiceCommands: "আপনি 'ভাষা পরিবর্তন করুন [ভাষার নাম]' বলে কণ্ঠ কমান্ড ব্যবহার করে ভাষা পরিবর্তন করতে পারেন।",
      pressButton: "ভাষা নির্বাচন করতে যেকোনো ভাষা বোতাম টিপুন, অথবা ভাষা পরিবর্তনের জন্য কণ্ঠ কমান্ড ব্যবহার করুন।"
    }
  },
  "te-IN": {
    languageSettings: "భాషా సెట్టింగులు",
    currentLanguage: "ప్రస్తుత భాష",
    testVoice: "వాయిస్ టెస్ట్",
    indianLanguages: "భారతీయ భాషలు",
    international: "అంతర్జాతీయ",
    voiceCommands: "భాషా మార్పు కోసం వాయిస్ కమాండ్లు:",
    changeLanguageTo: "భాషను మార్చండి",
    languageChanged: "భాష మార్చబడింది",
    selectLanguage: "భాషను ఎంచుకోండి",
    voiceTest: "వాయిస్ టెస్ట్",
    languageTest: "భాషా టెస్ట్",
    directions: {
      selectLanguage: "క్రింద ఇచ్చిన ఎంపికల నుండి ఒక భాషను ఎంచుకోండి. భాషను మార్చడానికి మీరు వాయిస్ కమాండ్లను కూడా ఉపయోగించవచ్చు.",
      testVoice: "ఎంచుకున్న భాష ఎలా ధ్వనిస్తుందో వినడానికి వాయిస్ టెస్ట్ బటన్ క్లిక్ చేయండి.",
      useVoiceCommands: "భాషను మార్చడానికి 'భాషను మార్చండి [భాష పేరు]' అని చెప్పవచ్చు.",
      pressButton: "భాషను ఎంచుకోవడానికి ఏదైనా భాషా బటన్ ను నొక్కండి, లేదా భాషను మార్చడానికి వాయిస్ కమాండ్లను ఉపయోగించండి."
    }
  },
  "ta-IN": {
    languageSettings: "மொழி அமைப்புகள்",
    currentLanguage: "தற்போதைய மொழி",
    testVoice: "குரல் சோதனை",
    indianLanguages: "இந்திய மொழிகள்",
    international: "பன்னாட்டு",
    voiceCommands: "மொழி மாற்றத்திற்கான குரல் கட்டளைகள்:",
    changeLanguageTo: "மொழியை மாற்றவும்",
    languageChanged: "மொழி மாற்றப்பட்டது",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    voiceTest: "குரல் சோதனை",
    languageTest: "மொழி சோதனை",
    directions: {
      selectLanguage: "கீழே உள்ள விருப்பங்களிலிருந்து ஒரு மொழியைத் தேர்ந்தெடுக்கவும். மொழியை மாற்ற குரல் கட்டளைகளையும் பயன்படுத்தலாம்.",
      testVoice: "தேர்ந்தெடுக்கப்பட்ட மொழி எவ்வாறு ஒலிக்கிறது என்பதைக் கேட்க குரல் சோதனை பொத்தானைக் கிளிக் செய்யவும்.",
      useVoiceCommands: "மொழியை மாற்ற 'மொழியை மாற்றவும் [மொழி பெயர்]' என்று கூறலாம்.",
      pressButton: "மொழியைத் தேர்ந்தெடுக்க எந்த மொழி பொத்தானையும் அழுத்தவும், அல்லது மொழியை மாற்ற குரல் கட்டளைகளைப் பயன்படுத்தவும்."
    }
  },
  "es-ES": {
    languageSettings: "Configuración de Idioma",
    currentLanguage: "Idioma Actual",
    testVoice: "Probar Voz",
    indianLanguages: "Idiomas Indios",
    international: "Internacional",
    voiceCommands: "Comandos de Voz para Cambiar Idioma:",
    changeLanguageTo: "Cambiar idioma a",
    languageChanged: "Idioma cambiado a",
    selectLanguage: "Seleccionar Idioma",
    voiceTest: "Prueba de Voz",
    languageTest: "Prueba de Idioma",
    directions: {
      selectLanguage: "Selecciona un idioma de las opciones a continuación. También puedes usar comandos de voz para cambiar el idioma.",
      testVoice: "Haz clic en el botón de prueba de voz para escuchar cómo suena el idioma seleccionado.",
      useVoiceCommands: "Puedes decir 'Cambiar idioma a [nombre del idioma]' para cambiar idiomas usando comandos de voz.",
      pressButton: "Presiona cualquier botón de idioma para seleccionarlo, o usa comandos de voz para cambiar el idioma."
    }
  },
  "fr-FR": {
    languageSettings: "Paramètres de Langue",
    currentLanguage: "Langue Actuelle",
    testVoice: "Tester la Voix",
    indianLanguages: "Langues Indiennes",
    international: "International",
    voiceCommands: "Commandes Vocales pour Changer de Langue:",
    changeLanguageTo: "Changer la langue vers",
    languageChanged: "Langue changée vers",
    selectLanguage: "Sélectionner la Langue",
    voiceTest: "Test de Voix",
    languageTest: "Test de Langue",
    directions: {
      selectLanguage: "Sélectionnez une langue parmi les options ci-dessous. Vous pouvez également utiliser des commandes vocales pour changer de langue.",
      testVoice: "Cliquez sur le bouton de test de voix pour entendre comment sonne la langue sélectionnée.",
      useVoiceCommands: "Vous pouvez dire 'Changer la langue vers [nom de la langue]' pour changer de langue en utilisant des commandes vocales.",
      pressButton: "Appuyez sur n'importe quel bouton de langue pour le sélectionner, ou utilisez des commandes vocales pour changer de langue."
    }
  },
  "de-DE": {
    languageSettings: "Spracheinstellungen",
    currentLanguage: "Aktuelle Sprache",
    testVoice: "Stimme Testen",
    indianLanguages: "Indische Sprachen",
    international: "International",
    voiceCommands: "Sprachbefehle zum Sprachenwechsel:",
    changeLanguageTo: "Sprache wechseln zu",
    languageChanged: "Sprache geändert zu",
    selectLanguage: "Sprache Auswählen",
    voiceTest: "Stimmtest",
    languageTest: "Sprachtest",
    directions: {
      selectLanguage: "Wählen Sie eine Sprache aus den unten stehenden Optionen. Sie können auch Sprachbefehle verwenden, um die Sprache zu ändern.",
      testVoice: "Klicken Sie auf die Stimmtest-Schaltfläche, um zu hören, wie die ausgewählte Sprache klingt.",
      useVoiceCommands: "Sie können 'Sprache wechseln zu [Sprachname]' sagen, um Sprachen mit Sprachbefehlen zu wechseln.",
      pressButton: "Drücken Sie eine beliebige Sprachschaltfläche, um sie auszuwählen, oder verwenden Sie Sprachbefehle, um die Sprache zu ändern."
    }
  },
  "ja-JP": {
    languageSettings: "言語設定",
    currentLanguage: "現在の言語",
    testVoice: "音声テスト",
    indianLanguages: "インドの言語",
    international: "国際",
    voiceCommands: "言語変更の音声コマンド:",
    changeLanguageTo: "言語を変更",
    languageChanged: "言語が変更されました",
    selectLanguage: "言語を選択",
    voiceTest: "音声テスト",
    languageTest: "言語テスト",
    directions: {
      selectLanguage: "下のオプションから言語を選択してください。音声コマンドを使用して言語を変更することもできます。",
      testVoice: "選択された言語の音を聞くには、音声テストボタンをクリックしてください。",
      useVoiceCommands: "音声コマンドを使用して言語を変更するには「言語を変更 [言語名]」と言うことができます。",
      pressButton: "言語を選択するには任意の言語ボタンを押すか、音声コマンドを使用して言語を変更してください。"
    }
  },
  "ko-KR": {
    languageSettings: "언어 설정",
    currentLanguage: "현재 언어",
    testVoice: "음성 테스트",
    indianLanguages: "인도 언어",
    international: "국제",
    voiceCommands: "언어 변경을 위한 음성 명령:",
    changeLanguageTo: "언어 변경",
    languageChanged: "언어가 변경되었습니다",
    selectLanguage: "언어 선택",
    voiceTest: "음성 테스트",
    languageTest: "언어 테스트",
    directions: {
      selectLanguage: "아래 옵션에서 언어를 선택하세요. 음성 명령을 사용하여 언어를 변경할 수도 있습니다.",
      testVoice: "선택된 언어의 소리를 듣려면 음성 테스트 버튼을 클릭하세요.",
      useVoiceCommands: "음성 명령을 사용하여 언어를 변경하려면 '언어 변경 [언어 이름]'이라고 말할 수 있습니다.",
      pressButton: "언어를 선택하려면 아무 언어 버튼이나 누르거나, 음성 명령을 사용하여 언어를 변경하세요."
    }
  },
  "zh-CN": {
    languageSettings: "语言设置",
    currentLanguage: "当前语言",
    testVoice: "语音测试",
    indianLanguages: "印度语言",
    international: "国际",
    voiceCommands: "语言更改的语音命令:",
    changeLanguageTo: "更改语言为",
    languageChanged: "语言已更改为",
    selectLanguage: "选择语言",
    voiceTest: "语音测试",
    languageTest: "语言测试",
    directions: {
      selectLanguage: "从下面的选项中选择一种语言。您也可以使用语音命令来更改语言。",
      testVoice: "点击语音测试按钮来听听所选语言的声音。",
      useVoiceCommands: "您可以说'更改语言为[语言名称]'来使用语音命令更改语言。",
      pressButton: "按任意语言按钮选择它，或使用语音命令更改语言。"
    }
  }
}

export function getTranslation(language: string): Translation {
  return translations[language] || translations["en-US"]
}





