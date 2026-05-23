"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Volume2, Check, Info } from "lucide-react"
import { getTranslation } from "@/lib/translations"

interface LanguageSelectorProps {
  currentLanguage: string
  supportedLanguages: { [key: string]: { name: string; voice: string } }
  onLanguageChange: (language: string) => void
  onSpeak?: (text: string) => void
}

export function LanguageSelector({ currentLanguage, supportedLanguages, onLanguageChange, onSpeak }: LanguageSelectorProps) {
  const t = getTranslation(currentLanguage)
  
  const languageCategories = {
    [t.indianLanguages]: ["hi-IN", "bn-IN", "te-IN", "ta-IN", "mr-IN", "gu-IN", "kn-IN", "ml-IN", "pa-IN", "ur-IN"],
    [t.international]: ["en-US", "es-ES", "fr-FR", "de-DE", "ja-JP", "ko-KR", "zh-CN"],
  }

  const handleLanguageChange = (langCode: string) => {
    onLanguageChange(langCode)
    if (onSpeak) {
      const langName = supportedLanguages[langCode]?.name
      onSpeak(`${t.languageChanged} ${langName}`)
    }
  }

  const handleTestVoice = () => {
    if (onSpeak) {
      const testMessages = {
        "en-US": "This is a test of the current language setting",
        "hi-IN": "यह वर्तमान भाषा सेटिंग का परीक्षण है",
        "bn-IN": "এটি বর্তমান ভাষা সেটিংয়ের পরীক্ষা",
        "te-IN": "ఇది ప్రస్తుత భాషా సెట్టింగ్ యొక్క పరీక్ష",
        "ta-IN": "இது தற்போதைய மொழி அமைப்பின் சோதனை",
        "es-ES": "Esta es una prueba de la configuración de idioma actual",
        "fr-FR": "Ceci est un test du paramètre de langue actuel",
        "de-DE": "Dies ist ein Test der aktuellen Spracheinstellung",
        "ja-JP": "これは現在の言語設定のテストです",
        "ko-KR": "이것은 현재 언어 설정의 테스트입니다",
        "zh-CN": "这是当前语言设置的测试"
      }
      const testMessage = testMessages[currentLanguage as keyof typeof testMessages] || testMessages["en-US"]
      onSpeak(testMessage)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center text-2xl">
            <Globe className="w-6 h-6 mr-3 text-primary" />
            {t.languageSettings}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
            <h3 className="font-semibold text-primary mb-2">{t.currentLanguage}</h3>
            <div className="flex items-center gap-3">
              <Badge variant="default" className="text-lg px-4 py-2">
                {supportedLanguages[currentLanguage]?.name}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={handleTestVoice}
              >
                <Volume2 className="w-4 h-4 mr-2" />
                {t.testVoice}
              </Button>
            </div>
          </div>

          {/* Voice Directions */}
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100">{t.directions.selectLanguage}</h4>
                <p className="text-sm text-blue-800 dark:text-blue-200">{t.directions.testVoice}</p>
                <p className="text-sm text-blue-800 dark:text-blue-200">{t.directions.useVoiceCommands}</p>
                <p className="text-sm text-blue-800 dark:text-blue-200">{t.directions.pressButton}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {Object.entries(languageCategories).map(([category, languages]) => (
              <div key={category}>
                <h3 className="text-lg font-semibold mb-4 text-foreground">{category}</h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {languages.map((langCode) => {
                    const lang = supportedLanguages[langCode]
                    if (!lang) return null

                    const isSelected = currentLanguage === langCode

                    return (
                      <Button
                        key={langCode}
                        variant={isSelected ? "default" : "outline"}
                        className={`h-auto p-4 justify-start text-left ${
                          isSelected ? "ring-2 ring-primary ring-offset-2" : ""
                        }`}
                        onClick={() => handleLanguageChange(langCode)}
                      >
                        <div className="flex items-center w-full">
                          <div className="flex-1">
                            <div className="font-medium text-base">{lang.name}</div>
                            <div className="text-sm opacity-70">{lang.voice}</div>
                          </div>
                          {isSelected && <Check className="w-5 h-5 ml-2 text-primary" />}
                        </div>
                      </Button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">{t.voiceCommands}</h4>
            <div className="grid gap-2 sm:grid-cols-2 text-sm">
              <div>• "{t.changeLanguageTo} Hindi"</div>
              <div>• "{t.changeLanguageTo} Bengali"</div>
              <div>• "{t.changeLanguageTo} Tamil"</div>
              <div>• "{t.changeLanguageTo} English"</div>
              <div>• "{t.changeLanguageTo} Spanish"</div>
              <div>• "{t.changeLanguageTo} French"</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
