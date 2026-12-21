import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const initialMessages = [
  {
    id: 'welcome',
    sender: 'assistant',
    text: 'Oi! 👋 Sou seu assistente financeiro. Posso ajudar você a pensar em um orçamento ou organizar seus gastos. O que gostaria de conversar?',
    time: 'Agora',
  },
];

function makeReply(message) {
  const normalized = message.toLowerCase();
  if (normalized.includes('orçamento') || normalized.includes('organizar')) {
    return 'Uma forma simples de começar é listar sua renda e os gastos fixos do mês. Depois, reserve um limite para cada categoria e acompanhe os gastos ao longo da semana. Como ainda não tenho seus dados, essa é uma sugestão geral. 🙂';
  }
  if (normalized.includes('econom') || normalized.includes('guardar')) {
    return 'Uma dica é escolher uma meta pequena e recorrente, como separar um valor definido toda semana. Também ajuda revisar assinaturas e gastos por impulso. Essa sugestão é geral, pois ainda não tenho acesso aos seus dados.';
  }
  if (normalized.includes('lazer') || normalized.includes('gastar')) {
    return 'Para planejar os gastos com lazer, você pode definir um limite semanal e anotar cada saída. Ainda não tenho acesso às suas despesas, então não consigo calcular quanto resta no seu orçamento.';
  }
  return 'Entendi! Ainda estou funcionando com respostas simuladas e não tenho acesso aos seus dados financeiros. Posso ajudar com ideias gerais de orçamento, economia e organização dos gastos. 🙂';
}

function getTime() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export default function FinanceChatScreen({ onBackToFinance }) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const scrollRef = useRef(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages, isReplying]);

  const sendMessage = (value = draft) => {
    const text = value.trim();
    if (!text || isReplying) return;

    setMessages((current) => [...current, { id: `user-${Date.now()}`, sender: 'user', text, time: getTime() }]);
    setDraft('');
    setIsReplying(true);

    setTimeout(() => {
      setMessages((current) => [...current, { id: `assistant-${Date.now()}`, sender: 'assistant', text: makeReply(text), time: getTime() }]);
      setIsReplying(false);
    }, 700);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={insets.top}
    >
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) + 8 }]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Voltar para finanças" onPress={onBackToFinance} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>Chat financeiro</Text>
          <Text style={styles.headerSubtitle}>Assistente de finanças</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.conversation}
        contentContainerStyle={styles.messagesContent}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        <Text style={styles.dateLabel}>HOJE</Text>
        {messages.map((message) => {
          const fromUser = message.sender === 'user';
          return (
            <View key={message.id} style={[styles.messageGroup, fromUser && styles.userMessageGroup]}>
              <View style={[styles.bubble, fromUser ? styles.userBubble : styles.assistantBubble]}>
                <Text style={[styles.messageText, fromUser && styles.userMessageText]}>{message.text}</Text>
              </View>
              <Text style={[styles.messageTime, fromUser && styles.userMessageTime]}>{message.time}</Text>
            </View>
          );
        })}
        {isReplying && (
          <View style={styles.typingBubble} accessibilityLabel="Assistente está respondendo">
            <View style={styles.typingDot} /><View style={styles.typingDot} /><View style={styles.typingDot} />
          </View>
        )}
      </ScrollView>

      <View style={[styles.composerArea, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <View style={styles.composer}>
          <TextInput
            accessibilityLabel="Digite uma mensagem"
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={() => sendMessage()}
            placeholder="Escreva sua mensagem..."
            placeholderTextColor="#858585"
            style={styles.input}
            multiline
            maxLength={500}
            returnKeyType="send"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Enviar mensagem"
            accessibilityState={{ disabled: !draft.trim() || isReplying }}
            disabled={!draft.trim() || isReplying}
            onPress={() => sendMessage()}
            style={[styles.sendButton, (!draft.trim() || isReplying) && styles.sendButtonDisabled]}
          >
            <Text style={styles.sendIcon}>↑</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  header: { minHeight: 76, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e6e6e6' },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  backIcon: { color: '#111', fontSize: 36, lineHeight: 38 },
  headerCopy: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  headerSubtitle: { marginTop: 3, fontSize: 12, color: '#737373' },
  headerSpacer: { width: 40 },
  conversation: { flex: 1 },
  messagesContent: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 16 },
  dateLabel: { alignSelf: 'center', color: '#999', fontSize: 10, fontWeight: '600', letterSpacing: 1, marginBottom: 18 },
  messageGroup: { alignSelf: 'flex-start', maxWidth: '84%', marginBottom: 12 },
  userMessageGroup: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  bubble: { borderRadius: 18, paddingHorizontal: 15, paddingVertical: 12 },
  assistantBubble: { backgroundColor: '#f0f0f0', borderBottomLeftRadius: 5 },
  userBubble: { backgroundColor: '#171717', borderBottomRightRadius: 5 },
  messageText: { color: '#1a1a1a', fontSize: 14, lineHeight: 21 },
  userMessageText: { color: '#fff' },
  messageTime: { color: '#999', fontSize: 10, marginTop: 4, marginHorizontal: 4 },
  userMessageTime: { textAlign: 'right' },
  typingBubble: { alignSelf: 'flex-start', flexDirection: 'row', gap: 5, backgroundColor: '#f0f0f0', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 13, marginBottom: 12 },
  typingDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#888' },
  composerArea: { paddingHorizontal: 14, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#e6e6e6', backgroundColor: '#fff' },
  composer: { minHeight: 48, maxHeight: 120, flexDirection: 'row', alignItems: 'flex-end', paddingLeft: 15, paddingRight: 6, paddingVertical: 5, borderRadius: 24, borderWidth: 1, borderColor: '#dedede', backgroundColor: '#fff' },
  input: { flex: 1, maxHeight: 104, minHeight: 36, paddingTop: 8, paddingBottom: 7, color: '#151515', fontSize: 14 },
  sendButton: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#111' },
  sendButtonDisabled: { backgroundColor: '#bdbdbd' },
  sendIcon: { color: '#fff', fontSize: 22, fontWeight: '600', lineHeight: 26 },
});
