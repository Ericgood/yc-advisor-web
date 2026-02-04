// YC Advisor 主应用逻辑
class YCAdvisorApp {
    constructor() {
        this.messagesContainer = document.getElementById('messages');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.resourcesPanel = document.getElementById('resourcesPanel');
        this.currentTopic = 'all';
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.autoResizeTextarea();
    }
    
    bindEvents() {
        // 发送消息
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        // 回车发送，Shift+回车换行
        this.userInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // 话题切换
        document.querySelectorAll('.topic-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTopic(e.target));
        });
        
        // 快速问题
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.dataset.question;
                this.userInput.value = question;
                this.sendMessage();
            });
        });
    }
    
    autoResizeTextarea() {
        this.userInput.addEventListener('input', () => {
            this.userInput.style.height = 'auto';
            this.userInput.style.height = Math.min(this.userInput.scrollHeight, 120) + 'px';
        });
    }
    
    sendMessage() {
        const text = this.userInput.value.trim();
        if (!text) return;
        
        // 添加用户消息
        this.addMessage(text, 'user');
        
        // 清空输入
        this.userInput.value = '';
        this.userInput.style.height = 'auto';
        
        // 显示正在输入
        this.showTyping();
        
        // 模拟 AI 思考时间
        setTimeout(() => {
            this.hideTyping();
            this.generateResponse(text);
        }, 1000 + Math.random() * 1000);
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '你' : 'YC';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        // 解析 Markdown 样式的文本
        content.innerHTML = this.parseMarkdown(text);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    parseMarkdown(text) {
        // 简单的 Markdown 解析
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // 粗体
            .replace(/\n/g, '<br>') // 换行
            .replace(/^\d+\.\s+(.*)$/gm, '<p>$1</p>') // 列表项
            .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.1);padding:2px 4px;border-radius:3px;">$1</code>'); // 代码
    }
    
    showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message system typing';
        typingDiv.id = 'typingIndicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">YC</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        this.messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    hideTyping() {
        const typing = document.getElementById('typingIndicator');
        if (typing) {
            typing.remove();
        }
    }
    
    generateResponse(userText) {
        // 匹配知识库
        const response = this.matchKnowledgeBase(userText);
        
        // 添加 AI 回复
        this.addMessage(response.response, 'system');
        
        // 显示引用资源
        this.displayResources(response.citations);
    }
    
    matchKnowledgeBase(text) {
        const lowerText = text.toLowerCase();
        
        // 遍历所有主题，匹配关键词
        for (const [topic, data] of Object.entries(YCKnowledgeBase)) {
            for (const keyword of data.keywords) {
                if (lowerText.includes(keyword.toLowerCase())) {
                    return data;
                }
            }
        }
        
        return DefaultResponse;
    }
    
    displayResources(citations) {
        if (!citations || citations.length === 0) {
            this.resourcesPanel.innerHTML = `
                <div class="empty-state">
                    <p>💡 当你提问时，相关的 YC 资源会显示在这里</p>
                </div>
            `;
            return;
        }
        
        const html = citations.map(citation => `
            <div class="resource-card">
                <span class="resource-type ${citation.type}">${citation.type}</span>
                <h4 class="resource-title">${citation.title}</h4>
                <p class="resource-author">by ${citation.author}</p>
                <a href="${citation.url}" target="_blank" class="resource-link">查看原文 →</a>
            </div>
        `).join('');
        
        this.resourcesPanel.innerHTML = html;
    }
    
    switchTopic(btn) {
        // 更新按钮状态
        document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        this.currentTopic = btn.dataset.topic;
        
        // 可以在这里添加按话题筛选的功能
        // 目前主要是视觉反馈
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new YCAdvisorApp();
});

// 响应式侧边栏切换（移动端）
function toggleSidebar(side) {
    const sidebar = document.querySelector(`.sidebar-${side}`);
    sidebar.classList.toggle('open');
}
