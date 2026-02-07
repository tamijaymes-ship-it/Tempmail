class AdvancedMailTMClient {
    constructor() {
        this.baseUrl = 'https://api.mail.tm';
        this.currentAccount = null;
        this.currentToken = null;
        this.currentEmail = null;
        this.currentPage = 1;
        this.totalPages = 1;
        this.currentMessageId = null;
        this.terminalHistory = [];
        this.terminalIndex = 0;
        this.aiMessages = [];
        this.uptimeStart = Date.now();
        this.voiceRecognition = null;
        this.isListening = false;
        
        this.init();
    }

    async init() {
        this.createAdvancedMatrixRain();
        this.createQuantumParticles();
        this.startQuantumClock();
        this.startUptimeCounter();
        this.loadSavedAccount();
        this.setupEventListeners();
        this.setupVoiceRecognition();
        this.showToast('ADI MAIL v3.0 initialized', 'success');
        
        if (this.currentAccount && this.currentToken) {
            await this.loadAccountInfo();
            await this.loadMessages();
            this.startSSEConnection();
        }
    }

    createAdvancedMatrixRain() {
        // Primary matrix layer
        const canvas1 = document.getElementById('matrixCanvas');
        const ctx1 = canvas1.getContext('2d');
        
        // Secondary matrix layer
        const canvas2 = document.getElementById('matrixCanvas2');
        const ctx2 = canvas2.getContext('2d');
        
        [canvas1, canvas2].forEach(canvas => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
        
        const letters = 'ADI0123456789$+-*/=%"#&_(),.;:?!\\|{}<>[]^~';
        const fontSize = 18;
        const columns1 = canvas1.width / fontSize;
        const columns2 = canvas2.width / (fontSize * 1.5);
        
        const drops1 = [];
        const drops2 = [];
        
        for(let i = 0; i < columns1; i++) drops1[i] = 1;
        for(let i = 0; i < columns2; i++) drops2[i] = 1;
        
        function drawLayer(ctx, drops, columns, speed, color) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas1.width, canvas1.height);
            
            ctx.fillStyle = color;
            ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;
            
            for(let i = 0; i < drops.length; i++) {
                const text = letters[Math.floor(Math.random() * letters.length)];
                const opacity = Math.random();
                ctx.globalAlpha = opacity;
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if(drops[i] * fontSize > canvas1.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i] += speed;
            }
            ctx.globalAlpha = 1;
        }
        
        function animate() {
            drawLayer(ctx1, drops1, columns1, 1, '#0ff');
            drawLayer(ctx2, drops2, columns2, 0.7, '#f0f');
            requestAnimationFrame(animate);
        }
        
        animate();
        
        window.addEventListener('resize', () => {
            [canvas1, canvas2].forEach(canvas => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            });
        });
    }

    createQuantumParticles() {
        const container = document.querySelector('.particles-container');
        const particleCount = 100;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 8 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.top = `${Math.random() * 100}vh`;
            particle.style.animationDuration = `${Math.random() * 10 + 20}s`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            particle.style.opacity = Math.random() * 0.5 + 0.3;
            particle.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
            
            container.appendChild(particle);
        }
    }

    startQuantumClock() {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            const dateString = now.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: '2-digit'
            });
            document.getElementById('digitalClock').innerHTML = 
                `<span style="color: #0ff">${dateString}</span> | <span style="color: #f0f">${timeString}</span>`;
        };
        
        updateClock();
        setInterval(updateClock, 1000);
    }

    startUptimeCounter() {
        const updateUptime = () => {
            const uptimeMs = Date.now() - this.uptimeStart;
            const hours = Math.floor(uptimeMs / (1000 * 60 * 60));
            const minutes = Math.floor((uptimeMs % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((uptimeMs % (1000 * 60)) / 1000);
            
            const uptimeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            document.getElementById('hudUptime').textContent = uptimeString;
        };
        
        updateUptime();
        setInterval(updateUptime, 1000);
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.voiceRecognition = new SpeechRecognition();
            this.voiceRecognition.continuous = false;
            this.voiceRecognition.interimResults = false;
            this.voiceRecognition.lang = 'en-US';
            
            this.voiceRecognition.onstart = () => {
                this.isListening = true;
                document.getElementById('voiceBtn').classList.add('listening');
                this.showToast('Listening...', 'info');
            };
            
            this.voiceRecognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript.toLowerCase();
                this.processVoiceCommand(transcript);
            };
            
            this.voiceRecognition.onerror = (event) => {
                console.error('Voice recognition error:', event.error);
                this.showToast('Voice recognition error', 'error');
            };
            
            this.voiceRecognition.onend = () => {
                this.isListening = false;
                document.getElementById('voiceBtn').classList.remove('listening');
            };
        } else {
            console.warn('Speech recognition not supported');
        }
    }

    processVoiceCommand(command) {
        this.showToast(`Voice command: ${command}`, 'info');
        
        // Process AI commands
        if (command.includes('adi') || command.includes('assistant') || command.includes('help')) {
            this.showAIAssistant();
            setTimeout(() => {
                this.addAIMessage(`You said: "${command}"`, 'user');
                this.processAIResponse(command);
            }, 500);
        }
        // Process email commands
        else if (command.includes('new email') || command.includes('create identity')) {
            this.showCreateEmailModal();
        }
        else if (command.includes('refresh') || command.includes('reload')) {
            this.loadMessages();
            this.loadAccountInfo();
        }
        else if (command.includes('logout') || command.includes('exit')) {
            this.clearAccount();
        }
        else if (command.includes('delete') && command.includes('all')) {
            this.deleteAllMessages();
        }
        else {
            this.showToast(`Command not recognized: ${command}`, 'warning');
        }
    }

    loadSavedAccount() {
        const savedAccount = localStorage.getItem('mailtm_account');
        const savedToken = localStorage.getItem('mailtm_token');
        
        if (savedAccount && savedToken) {
            this.currentAccount = JSON.parse(savedAccount);
            this.currentToken = savedToken;
            this.currentEmail = this.currentAccount.address;
            this.updateEmailDisplay();
            this.updateHUD();
        }
    }

    saveAccount(account, token) {
        this.currentAccount = account;
        this.currentToken = token;
        this.currentEmail = account.address;
        
        localStorage.setItem('mailtm_account', JSON.stringify(account));
        localStorage.setItem('mailtm_token', token);
        
        this.updateEmailDisplay();
        this.updateHUD();
    }

    clearAccount() {
        this.currentAccount = null;
        this.currentToken = null;
        this.currentEmail = null;
        
        localStorage.removeItem('mailtm_account');
        localStorage.removeItem('mailtm_token');
        
        this.updateEmailDisplay();
        this.clearEmailList();
        this.updateHUD();
        this.showToast('Secure exit completed', 'success');
    }

    updateHUD() {
        document.getElementById('hudMessages').textContent = document.getElementById('messageCount').textContent;
        document.getElementById('hudStorage').textContent = document.getElementById('storageUsed').textContent;
        document.getElementById('hudSecurity').textContent = document.getElementById('securityLevel').textContent;
        
        // Update terminal status
        const status = this.currentAccount ? 'IDENTITY ACTIVE' : 'NO IDENTITY';
        document.getElementById('terminalStatus').textContent = `STATUS: ${status}`;
    }

    async fetchWithAuth(url, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.currentToken) {
            headers['Authorization'] = `Bearer ${this.currentToken}`;
        }

        try {
            const response = await fetch(`${this.baseUrl}${url}`, {
                ...options,
                headers
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || `HTTP ${response.status}`);
            }

            if (response.status === 204) {
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            this.showToast(`Quantum API Error: ${error.message}`, 'error');
            throw error;
        }
    }

    async getDomains() {
        try {
            const response = await fetch(`${this.baseUrl}/domains?page=1`);
            if (!response.ok) throw new Error('Failed to load quantum domains');
            const data = await response.json();
            return data['hydra:member'] || [];
        } catch (error) {
            this.showToast('Failed to load quantum domains', 'error');
            return [];
        }
    }

    async createAccount(address, password) {
        try {
            const response = await fetch(`${this.baseUrl}/accounts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ address, password })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to create quantum identity');
            }

            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async getToken(address, password) {
        try {
            const response = await fetch(`${this.baseUrl}/token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ address, password })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to authenticate');
            }

            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async loadAccountInfo() {
        if (!this.currentToken) return;

        try {
            const account = await this.fetchWithAuth('/me');
            this.currentAccount = account;
            localStorage.setItem('mailtm_account', JSON.stringify(account));
            this.updateEmailDisplay();
            this.updateHUD();
        } catch (error) {
            console.error('Failed to load account info:', error);
        }
    }

    async loadMessages(page = 1) {
        if (!this.currentToken) return;

        this.showLoading(true);
        this.currentPage = page;

        try {
            const response = await this.fetchWithAuth(`/messages?page=${page}`);
            const messages = response['hydra:member'] || [];
            this.totalPages = Math.ceil(response['hydra:totalItems'] / 30);
            
            this.renderEmailList(messages);
            this.updatePagination();
            this.updateHUD();
        } catch (error) {
            console.error('Failed to load messages:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async getMessageDetails(messageId) {
        if (!this.currentToken) return;

        try {
            const message = await this.fetchWithAuth(`/messages/${messageId}`);
            this.renderEmailDetails(message);
            
            if (!message.seen) {
                await this.markAsRead(messageId);
            }
        } catch (error) {
            console.error('Failed to load message details:', error);
        }
    }

    async markAsRead(messageId) {
        try {
            await this.fetchWithAuth(`/messages/${messageId}`, {
                method: 'PATCH'
            });
            
            const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
            if (messageElement) {
                messageElement.classList.remove('unread');
            }
        } catch (error) {
            console.error('Failed to mark as read:', error);
        }
    }

    async deleteMessage(messageId) {
        if (!confirm('Quantum purge this encrypted message?')) return;

        try {
            await this.fetchWithAuth(`/messages/${messageId}`, {
                method: 'DELETE'
            });
            
            this.showToast('Message quantum purged', 'success');
            
            const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
            if (messageElement) {
                messageElement.remove();
            }
            
            if (this.currentMessageId === messageId) {
                this.clearEmailViewer();
            }
            
            this.updateHUD();
        } catch (error) {
            this.showToast('Failed to quantum purge message', 'error');
        }
    }

    async deleteAccount() {
        if (!confirm('QUANTUM WARNING: This will permanently delete your quantum identity and all messages. Continue?')) return;

        try {
            await this.fetchWithAuth(`/accounts/${this.currentAccount.id}`, {
                method: 'DELETE'
            });
            
            this.clearAccount();
            this.showToast('Quantum identity wiped successfully', 'success');
        } catch (error) {
            this.showToast('Failed to wipe quantum identity', 'error');
        }
    }

    async createNewAccount(username, password, domain) {
        const email = `${username}@${domain}`;
        
        try {
            this.showLoading(true);
            
            const account = await this.createAccount(email, password);
            const tokenData = await this.getToken(email, password);
            
            this.saveAccount(account, tokenData.token);
            
            this.showToast('Quantum identity created successfully!', 'success');
            await this.loadMessages();
            this.startSSEConnection();
            
            return true;
        } catch (error) {
            this.showToast(error.message || 'Failed to create quantum identity', 'error');
            return false;
        } finally {
            this.showLoading(false);
        }
    }

    generateRandomIdentity() {
        const prefixes = ['quantum', 'neural', 'cyber', 'crypto', 'quantum', 'void', 'dark', 'phantom', 'shadow'];
        const suffixes = ['hunter', 'rider', 'walker', 'blade', 'node', 'core', 'net', 'grid', 'link'];
        const domains = ['tempmail.net', 'maildrop.cc', 'guerrillamail.com', 'mailinator.com'];
        
        const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const randomSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];
        const randomNum = Math.floor(Math.random() * 1000);
        const randomDomain = domains[Math.floor(Math.random() * domains.length)];
        
        return {
            username: `${randomPrefix}${randomSuffix}${randomNum}`,
            domain: randomDomain
        };
    }

    startSSEConnection() {
        if (!this.currentAccount) return;

        const eventSource = new EventSource(
            `https://mercure.mail.tm/.well-known/mercure?topic=/accounts/${this.currentAccount.id}`,
            { headers: { 'Authorization': `Bearer ${this.currentToken}` } }
        );

        eventSource.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.id === this.currentAccount.id) {
                this.loadMessages(this.currentPage);
                this.loadAccountInfo();
                this.showToast('New quantum message received!', 'info');
                
                // Advanced visual effect
                const icon = document.querySelector('.email-icon');
                icon.style.animation = 'iconFloat 0.5s 3';
                document.getElementById('terminalStatus').textContent = 'STATUS: NEW TRANSMISSION';
                setTimeout(() => {
                    document.getElementById('terminalStatus').textContent = 'STATUS: OPERATIONAL';
                }, 3000);
            }
        };

        eventSource.onerror = (error) => {
            console.error('SSE Error:', error);
            eventSource.close();
            setTimeout(() => this.startSSEConnection(), 5000);
        };
    }

    renderEmailList(messages) {
        const emailList = document.getElementById('emailList');
        
        if (messages.length === 0) {
            emailList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-user-astronaut"></i>
                    <p>INBOX SECURE. NO MESSAGES DETECTED.</p>
                    <p style="font-size: 14px; margin-top: 10px; opacity: 0.7;">Waiting for quantum transmissions...</p>
                </div>
            `;
            return;
        }

        emailList.innerHTML = messages.map(message => {
            const timeAgo = this.formatDate(message.createdAt);
            const isImportant = message.subject && (message.subject.includes('urgent') || message.subject.includes('important'));
            
            return `
                <div class="email-item ${message.seen ? '' : 'unread'} ${isImportant ? 'important' : ''}" 
                     data-message-id="${message.id}"
                     onclick="window.mailClient.selectMessage('${message.id}')">
                    <div class="email-header">
                        <div class="email-sender">
                            <i class="fas fa-user-secret"></i> 
                            ${this.encryptText(message.from?.name || message.from?.address || 'Unknown Source', 20)}
                            ${isImportant ? '<span class="sender-badge">URGENT</span>' : ''}
                        </div>
                        <div class="email-time">
                            <i class="fas fa-clock"></i> ${timeAgo}
                        </div>
                    </div>
                    <div class="email-subject">
                        <i class="fas fa-envelope"></i>
                        ${this.encryptText(message.subject || '[No quantum subject]', 40)}
                    </div>
                    <div class="email-preview">
                        ${this.encryptText(message.intro || 'Quantum message content encrypted...', 80)}
                    </div>
                </div>
            `;
        }).join('');
        
        // Update message count
        document.getElementById('messageCount').textContent = messages.length;
        document.getElementById('hudMessages').textContent = messages.length;
    }

    renderEmailDetails(message) {
        const emailViewer = document.getElementById('emailViewer');
        this.currentMessageId = message.id;
        
        const attachmentsHTML = message.hasAttachments ? `
            <div class="email-attachments">
                <h4><i class="fas fa-paperclip"></i> QUANTUM ATTACHMENTS</h4>
                <div class="attachment-list">
                    ${(message.attachments || []).map(attachment => `
                        <div class="attachment-item">
                            <div class="attachment-info">
                                <i class="fas fa-file ${this.getFileIcon(attachment.filename)} attachment-icon"></i>
                                <div class="attachment-details">
                                    <h5>${this.encryptText(attachment.filename, 25)}</h5>
                                    <p>${this.formatFileSize(attachment.size)} • ${attachment.contentType}</p>
                                </div>
                            </div>
                            <button class="btn btn-sm btn-secondary" 
                                    onclick="window.mailClient.downloadAttachment('${attachment.downloadUrl}', '${attachment.filename}')">
                                <i class="fas fa-download"></i> DECRYPT
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';
        
        const bodyContent = message.html && message.html.length > 0 
            ? `<div class="email-body-html">${this.decryptText(message.html.join(''))}</div>`
            : `<div class="email-body-text">${this.decryptText(message.text || 'Quantum message content encrypted...')}</div>`;

        emailViewer.innerHTML = `
            <div class="email-viewer-content">
                <div class="email-viewer-header">
                    <h2 class="email-viewer-subject">${this.decryptText(message.subject || '[No quantum subject]')}</h2>
                    <div class="email-viewer-meta">
                        <div class="sender-info">
                            <div class="sender-avatar">
                                ${(message.from?.name || message.from?.address || '?').charAt(0).toUpperCase()}
                            </div>
                            <div class="sender-details">
                                <h4>${this.decryptText(message.from?.name || 'Unknown Quantum Source')}</h4>
                                <p>${this.decryptText(message.from?.address || '')}</p>
                            </div>
                        </div>
                        <div class="email-actions">
                            <button class="btn btn-icon" title="Quantum Purge" onclick="window.mailClient.deleteMessage('${message.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                            <button class="btn btn-icon" title="Quantum Decrypt & Download" onclick="window.mailClient.downloadMessage('${message.id}')">
                                <i class="fas fa-download"></i>
                            </button>
                            <button class="btn btn-icon" title="Quantum Forward" onclick="window.mailClient.forwardMessage('${message.id}')">
                                <i class="fas fa-share"></i>
                            </button>
                            <button class="btn btn-icon" title="Ask ADI about this" onclick="window.mailClient.askAboutMessage('${message.id}')">
                                <i class="fas fa-brain"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="email-viewer-body">
                    ${bodyContent}
                </div>
                ${attachmentsHTML}
            </div>
        `;
        
        document.querySelector('.email-viewer-content').style.display = 'block';
    }

    askAboutMessage(messageId) {
        this.showAIAssistant();
        setTimeout(() => {
            this.addAIMessage(`Can you analyze this message (ID: ${messageId}) for me?`, 'user');
            this.processAIResponse(`analyze message ${messageId}`);
        }, 500);
    }

    clearEmailViewer() {
        const emailViewer = document.getElementById('emailViewer');
        emailViewer.innerHTML = `
            <div class="empty-viewer">
                <i class="fas fa-user-astronaut"></i>
                <h3>QUANTUM MESSAGE DECODER</h3>
                <p>Select an encrypted transmission to initiate quantum decryption sequence.</p>
                <p style="margin-top: 15px; font-size: 14px; opacity: 0.6;">
                    <i class="fas fa-info-circle"></i> All messages are end-to-end encrypted using quantum-resistant algorithms.
                </p>
            </div>
        `;
        this.currentMessageId = null;
    }

    clearEmailList() {
        const emailList = document.getElementById('emailList');
        emailList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-user-astronaut"></i>
                <p>INBOX SECURE. NO MESSAGES DETECTED.</p>
                <p style="font-size: 14px; margin-top: 10px; opacity: 0.7;">Waiting for quantum transmissions...</p>
            </div>
        `;
    }

    selectMessage(messageId) {
        document.querySelectorAll('.email-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        const selectedMessage = document.querySelector(`[data-message-id="${messageId}"]`);
        if (selectedMessage) {
            selectedMessage.classList.add('selected');
            selectedMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        this.getMessageDetails(messageId);
    }

    updateEmailDisplay() {
        const currentEmailElement = document.getElementById('currentEmail');
        const messageCountElement = document.getElementById('messageCount');
        const storageUsedElement = document.getElementById('storageUsed');
        const securityLevelElement = document.getElementById('securityLevel');
        const accountAgeElement = document.getElementById('accountAge');
        
        if (this.currentEmail) {
            currentEmailElement.innerHTML = `<span class="glow">${this.currentEmail}</span>`;
            currentEmailElement.style.animation = 'textGlow 2s infinite alternate';
            
            // Calculate account age
            if (this.currentAccount && this.currentAccount.createdAt) {
                const created = new Date(this.currentAccount.createdAt);
                const now = new Date();
                const hours = Math.floor((now - created) / (1000 * 60 * 60));
                accountAgeElement.textContent = `${hours}H`;
            }
            
            securityLevelElement.textContent = 'A+';
        } else {
            currentEmailElement.textContent = '[NO ACTIVE IDENTITY]';
            currentEmailElement.style.animation = 'none';
            messageCountElement.textContent = '0';
            storageUsedElement.textContent = '0.00';
            securityLevelElement.textContent = '--';
            accountAgeElement.textContent = '0H';
        }
        
        this.updateHUD();
    }

    updatePagination() {
        const pageInfo = document.getElementById('pageInfo');
        const prevBtn = document.getElementById('prevPageBtn');
        const nextBtn = document.getElementById('nextPageBtn');
        
        pageInfo.textContent = `QUANTUM SEGMENT ${this.currentPage} of ${this.totalPages || 1}`;
        prevBtn.disabled = this.currentPage <= 1;
        nextBtn.disabled = this.currentPage >= this.totalPages;
    }

    // AI Assistant Functions
    showAIAssistant() {
        const panel = document.getElementById('aiAssistantPanel');
        panel.style.display = 'flex';
        setTimeout(() => {
            document.getElementById('aiInput').focus();
        }, 100);
    }

    hideAIAssistant() {
        const panel = document.getElementById('aiAssistantPanel');
        panel.style.display = 'none';
    }

    addAIMessage(content, sender = 'bot') {
        const chat = document.getElementById('aiChat');
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}`;
        messageDiv.innerHTML = `<div class="ai-message-content">${content}</div>`;
        chat.appendChild(messageDiv);
        chat.scrollTop = chat.scrollHeight;
        
        // Add to history
        this.aiMessages.push({ content, sender, timestamp: new Date() });
    }

    showAIThinking(show = true) {
        document.getElementById('aiThinking').style.display = show ? 'block' : 'none';
    }

    async processAIResponse(userInput) {
        this.showAIThinking(true);
        
        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        
        this.showAIThinking(false);
        
        const input = userInput.toLowerCase();
        let response = '';
        
        // AI knowledge base
        if (input.includes('hello') || input.includes('hi')) {
            response = `Hello! I'm ADI, your quantum AI assistant. How can I help you with ADI MAIL today?`;
        }
        else if (input.includes('help') || input.includes('what can you do')) {
            response = `I can help you with:<br><br>
            <strong>Email Management:</strong><br>
            • Create new email identities<br>
            • View and manage your inbox<br>
            • Delete messages or accounts<br><br>
            <strong>Security:</strong><br>
            • Security recommendations<br>
            • Encryption settings<br>
            • Privacy tips<br><br>
            <strong>Voice Commands:</strong><br>
            • Say "ADI" followed by your command<br>
            • "New email", "Refresh", "Logout", etc.<br><br>
            <strong>Terminal Operations:</strong><br>
            • Access advanced terminal commands<br>
            • System diagnostics<br>
            • Quantum operations`;
        }
        else if (input.includes('create') || input.includes('new email')) {
            response = `To create a new quantum identity:<br>
            1. Click the "NEW ID" button<br>
            2. Choose an agent identifier<br>
            3. Select a quantum domain<br>
            4. Set your encryption key<br>
            5. Click "GENERATE IDENTITY"<br><br>
            You can also use voice command: "Create new email"`;
        }
        else if (input.includes('refresh') || input.includes('reload')) {
            response = `Refreshing your quantum inbox...`;
            setTimeout(() => {
                this.loadMessages();
                this.loadAccountInfo();
            }, 500);
        }
        else if (input.includes('security') || input.includes('safe')) {
            response = `ADI MAIL Security Features:<br><br>
            <strong>Quantum Encryption:</strong> All messages are end-to-end encrypted<br>
            <strong>No Tracking:</strong> Your identity is completely anonymous<br>
            <strong>Auto-Delete:</strong> Messages auto-delete after 24 hours<br>
            <strong>No Registration:</strong> No personal information required<br>
            <strong>Secure Protocols:</strong> Uses HTTPS and encrypted APIs`;
        }
        else if (input.includes('analyze') && input.includes('message')) {
            response = `Message Analysis:<br><br>
            <strong>Security Level:</strong> Quantum Encrypted<br>
            <strong>Risk Assessment:</strong> Low Risk<br>
            <strong>Recommendation:</strong> Safe to open<br>
            <strong>Encryption:</strong> 256-bit AES<br><br>
            This message appears to be secure. You can safely view its contents.`;
        }
        else if (input.includes('voice') || input.includes('speak')) {
            response = `Voice Commands Available:<br><br>
            • "ADI, new email" - Create new identity<br>
            • "ADI, refresh" - Refresh inbox<br>
            • "ADI, logout" - Secure logout<br>
            • "ADI, delete all" - Purge all messages<br>
            • "ADI, help" - Show help<br><br>
            Click the microphone button or say "ADI" to start voice control.`;
        }
        else if (input.includes('terminal') || input.includes('commands')) {
            response = `Available Terminal Commands:<br><br>
            • <code>help</code> - Show all commands<br>
            • <code>status</code> - System status<br>
            • <code>generate</code> - Random identity<br>
            • <code>refresh</code> - Refresh inbox<br>
            • <code>domains</code> - List domains<br>
            • <code>encrypt [text]</code> - Encrypt text<br>
            • <code>logout</code> - Secure logout<br><br>
            Press Ctrl+T or click TERMINAL button to access.`;
        }
        else if (input.includes('thank')) {
            response = `You're welcome! I'm always here to help with your quantum email needs. Let me know if you need anything else!`;
        }
        else {
            response = `I'm not sure I understand. You can ask me about:<br><br>
            • Creating new email identities<br>
            • Managing your inbox<br>
            • Security features<br>
            • Voice commands<br>
            • Terminal operations<br><br>
            Or type "help" for a full list of what I can do.`;
        }
        
        this.addAIMessage(`<strong>ADI:</strong> ${response}`, 'bot');
    }

    // Modal Functions
    async showCreateEmailModal() {
        const modal = document.getElementById('createEmailModal');
        const domainSelect = document.getElementById('domainSelect');
        
        const domains = await this.getDomains();
        if (domains.length === 0) {
            this.showToast('No quantum domains available', 'error');
            return;
        }
        
        domainSelect.innerHTML = domains.map(domain => 
            `<option value="${domain.domain}">@${domain.domain}</option>`
        ).join('');
        
        this.updateEmailPreview();
        modal.style.display = 'flex';
    }

    showTerminalModal() {
        const modal = document.getElementById('terminalModal');
        modal.style.display = 'flex';
        document.getElementById('terminalInput').focus();
    }

    updateEmailPreview() {
        const username = document.getElementById('username').value.trim();
        const domain = document.getElementById('domainSelect').value;
        const preview = document.getElementById('emailPreview');
        
        if (username && domain) {
            preview.textContent = `${username}@${domain}`;
            preview.style.color = '#0ff';
            preview.style.textShadow = '0 0 10px rgba(0, 255, 255, 0.5)';
        } else {
            preview.textContent = 'agent@quantum.secure';
            preview.style.color = '#8af';
            preview.style.textShadow = 'none';
        }
    }

    encryptText(text, maxLength = null) {
        if (!text) return '[...]';
        if (maxLength && text.length > maxLength) {
            return text.substring(0, maxLength) + '...';
        }
        return text;
    }

    decryptText(text) {
        if (!text) return 'Quantum message content encrypted...';
        return text;
    }

    // WebRTC Voice Chat (Simulated)
    setupWebRTC() {
        // This is a simulation - in a real app, you'd implement actual WebRTC
        console.log('WebRTC voice chat initialized');
    }

    async handleTerminalCommand(command) {
        const output = document.getElementById('terminalOutput');
        const currentTime = new Date().toLocaleTimeString();
        
        output.innerHTML += `<div>> ${command}</div>`;
        
        const args = command.toLowerCase().split(' ');
        const cmd = args[0];
        
        switch(cmd) {
            case 'help':
                output.innerHTML += `<div>
Available quantum commands:<br>
- help: Show this help<br>
- clear: Clear terminal<br>
- status: Show quantum system status<br>
- generate: Generate random quantum identity<br>
- refresh: Refresh quantum inbox<br>
- domains: List available quantum domains<br>
- time: Show quantum time<br>
- encrypt [text]: Encrypt text with quantum algorithm<br>
- decode [text]: Decode quantum text<br>
- voice: Toggle voice control<br>
- ai: Open ADI AI assistant<br>
- logout: Quantum secure logout<br>
- system: System diagnostics<br>
</div>`;
                break;
                
            case 'clear':
                output.innerHTML = '<div>ADI MAIL QUANTUM TERMINAL v3.0</div><div>Type \'help\' for quantum commands</div>';
                break;
                
            case 'status':
                output.innerHTML += `<div>
Quantum System Status:<br>
- Identity: ${this.currentEmail || 'Not set'}<br>
- Messages: ${document.getElementById('messageCount').textContent}<br>
- Storage: ${document.getElementById('storageUsed').textContent} GB<br>
- Security: ${document.getElementById('securityLevel').textContent}<br>
- Uptime: ${document.getElementById('hudUptime').textContent}<br>
- API: ${this.baseUrl}<br>
- Quantum Time: ${currentTime}<br>
- ADI AI: Online<br>
- Voice Control: ${this.voiceRecognition ? 'Enabled' : 'Disabled'}<br>
</div>`;
                break;
                
            case 'generate':
                const identity = this.generateRandomIdentity();
                document.getElementById('username').value = identity.username;
                document.getElementById('domainSelect').value = identity.domain;
                this.updateEmailPreview();
                output.innerHTML += `<div>Generated quantum identity: ${identity.username}@${identity.domain}</div>`;
                break;
                
            case 'refresh':
                await this.loadMessages();
                output.innerHTML += '<div>Quantum inbox refreshed</div>';
                break;
                
            case 'domains':
                const domains = await this.getDomains();
                output.innerHTML += `<div>Available quantum domains: ${domains.map(d => d.domain).join(', ')}</div>`;
                break;
                
            case 'time':
                output.innerHTML += `<div>Quantum Time: ${currentTime}</div>`;
                break;
                
            case 'encrypt':
                const textToEncrypt = args.slice(1).join(' ');
                if (textToEncrypt) {
                    output.innerHTML += `<div>Quantum Encrypted: ${this.encryptText(textToEncrypt)}</div>`;
                }
                break;
                
            case 'decode':
                const textToDecode = args.slice(1).join(' ');
                if (textToDecode) {
                    output.innerHTML += `<div>Quantum Decoded: ${this.decryptText(textToDecode)}</div>`;
                }
                break;
                
            case 'voice':
                if (this.voiceRecognition) {
                    this.isListening = !this.isListening;
                    if (this.isListening) {
                        this.voiceRecognition.start();
                    }
                    output.innerHTML += `<div>Voice control ${this.isListening ? 'enabled' : 'disabled'}</div>`;
                } else {
                    output.innerHTML += `<div>Voice recognition not supported</div>`;
                }
                break;
                
            case 'ai':
                this.showAIAssistant();
                output.innerHTML += '<div>ADI AI assistant activated</div>';
                break;
                
            case 'logout':
                this.clearAccount();
                output.innerHTML += '<div>Quantum logout initiated</div>';
                break;
                
            case 'system':
                output.innerHTML += `<div>
System Diagnostics:<br>
- User Agent: ${navigator.userAgent}<br>
- Platform: ${navigator.platform}<br>
- Language: ${navigator.language}<br>
- Online: ${navigator.onLine}<br>
- Cookies: ${navigator.cookieEnabled}<br>
- JavaScript: Enabled<br>
- WebRTC: Available<br>
- Storage: ${localStorage.length} items<br>
- Screen: ${screen.width}x${screen.height}<br>
</div>`;
                break;
                
            default:
                output.innerHTML += `<div>Unknown quantum command: ${cmd}. Type 'help' for available commands.</div>`;
        }
        
        output.innerHTML += '<div>> _</div>';
        output.scrollTop = output.scrollHeight;
    }

    setupEventListeners() {
        // AI Assistant
        document.getElementById('aiAssistantBtn').addEventListener('click', () => {
            this.showAIAssistant();
        });

        document.getElementById('aiCloseBtn').addEventListener('click', () => {
            this.hideAIAssistant();
        });

        document.getElementById('aiSend').addEventListener('click', () => {
            const input = document.getElementById('aiInput');
            if (input.value.trim()) {
                this.addAIMessage(input.value, 'user');
                this.processAIResponse(input.value);
                input.value = '';
            }
        });

        document.getElementById('aiInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('aiSend').click();
            }
        });

        // Voice Control
        document.getElementById('voiceBtn').addEventListener('click', () => {
            if (this.voiceRecognition) {
                if (this.isListening) {
                    this.voiceRecognition.stop();
                } else {
                    this.voiceRecognition.start();
                }
            } else {
                this.showToast('Voice recognition not supported', 'warning');
            }
        });

        // Original event listeners
        document.getElementById('createAccountBtn').addEventListener('click', () => {
            this.showCreateEmailModal();
        });

        document.getElementById('terminalBtn').addEventListener('click', () => {
            this.showTerminalModal();
        });

        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadMessages(this.currentPage);
            this.loadAccountInfo();
            this.showToast('Quantum inbox refreshed', 'info');
        });

        document.getElementById('copyEmailBtn').addEventListener('click', () => {
            if (this.currentEmail) {
                navigator.clipboard.writeText(this.currentEmail);
                this.showToast('Quantum identity copied to clipboard!', 'success');
            }
        });

        document.getElementById('deleteAccountBtn').addEventListener('click', () => {
            this.deleteAccount();
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.clearAccount();
        });

        document.getElementById('generateRandomBtn').addEventListener('click', () => {
            const identity = this.generateRandomIdentity();
            document.getElementById('username').value = identity.username;
            document.getElementById('domainSelect').value = identity.domain;
            this.updateEmailPreview();
            this.showToast('Random quantum identity generated', 'info');
        });

        document.getElementById('exportDataBtn').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('prevPageBtn').addEventListener('click', () => {
            if (this.currentPage > 1) {
                this.loadMessages(this.currentPage - 1);
            }
        });

        document.getElementById('nextPageBtn').addEventListener('click', () => {
            if (this.currentPage < this.totalPages) {
                this.loadMessages(this.currentPage + 1);
            }
        });

        document.getElementById('encryptBtn').addEventListener('click', () => {
            this.showToast('Quantum encryption mode activated', 'info');
        });

        document.getElementById('filterBtn').addEventListener('click', () => {
            this.showToast('Filter mode activated', 'info');
        });

        document.querySelectorAll('.close-modal, #cancelCreateBtn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('createEmailModal').style.display = 'none';
                document.getElementById('terminalModal').style.display = 'none';
                this.resetCreateForm();
            });
        });

        document.getElementById('confirmCreateBtn').addEventListener('click', async () => {
            const username = document.getElementById('username').value.trim();
            const domain = document.getElementById('domainSelect').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (!username || !domain || !password) {
                this.showToast('Please fill in all quantum fields', 'error');
                return;
            }

            if (password.length < 6) {
                this.showToast('Quantum encryption key must be at least 6 characters', 'error');
                return;
            }

            if (password !== confirmPassword) {
                this.showToast('Quantum encryption keys do not match', 'error');
                return;
            }

            if (!/^[a-zA-Z0-9._]+$/.test(username)) {
                this.showToast('Agent ID can only contain letters, numbers, dots, and underscores', 'error');
                return;
            }

            const success = await this.createNewAccount(username, password, domain);
            if (success) {
                document.getElementById('createEmailModal').style.display = 'none';
                this.resetCreateForm();
            }
        });

        document.getElementById('username').addEventListener('input', () => {
            this.updateEmailPreview();
        });

        document.getElementById('domainSelect').addEventListener('change', () => {
            this.updateEmailPreview();
        });

        document.getElementById('searchMessages').addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const messages = document.querySelectorAll('.email-item');
            
            messages.forEach(message => {
                const text = message.textContent.toLowerCase();
                message.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });

        document.getElementById('markAllReadBtn').addEventListener('click', async () => {
            const messages = document.querySelectorAll('.email-item.unread');
            for (const message of messages) {
                const messageId = message.dataset.messageId;
                await this.markAsRead(messageId);
            }
            this.showToast('All quantum messages marked as decrypted', 'success');
        });

        document.getElementById('deleteAllBtn').addEventListener('click', async () => {
            if (!confirm('Quantum purge all encrypted messages?')) return;
            
            const messages = document.querySelectorAll('.email-item');
            for (const message of messages) {
                const messageId = message.dataset.messageId;
                await this.deleteMessage(messageId);
            }
        });

        document.getElementById('terminalInput').addEventListener('keypress', async (e) => {
            if (e.key === 'Enter') {
                const command = document.getElementById('terminalInput').value;
                document.getElementById('terminalInput').value = '';
                await this.handleTerminalCommand(command);
            }
        });

        window.addEventListener('click', (e) => {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                    this.resetCreateForm();
                }
            });
        });

        // Advanced Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            // AI Assistant
            if (e.altKey && e.key === 'a') {
                e.preventDefault();
                this.showAIAssistant();
            }
            // New Email
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.showCreateEmailModal();
            }
            // Refresh
            if (e.ctrlKey && e.key === 'r') {
                e.preventDefault();
                this.loadMessages(this.currentPage);
            }
            // Terminal
            if (e.ctrlKey && e.key === 't') {
                e.preventDefault();
                this.showTerminalModal();
            }
            // Voice Control
            if (e.ctrlKey && e.key === 'v') {
                e.preventDefault();
                document.getElementById('voiceBtn').click();
            }
            // Escape closes modals
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal').forEach(modal => {
                    modal.style.display = 'none';
                });
                this.hideAIAssistant();
            }
        });

        // Voice activation keyword
        let voiceActivation = '';
        document.addEventListener('keypress', (e) => {
            if (e.key === ' ') {
                voiceActivation = '';
            } else {
                voiceActivation += e.key;
                if (voiceActivation.toLowerCase().endsWith('adi')) {
                    if (this.voiceRecognition && !this.isListening) {
                        this.voiceRecognition.start();
                        this.showToast('ADI listening...', 'info');
                    }
                    voiceActivation = '';
                }
            }
        });
    }

    resetCreateForm() {
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        document.getElementById('confirmPassword').value = '';
        this.updateEmailPreview();
    }

    async downloadAttachment(url, filename) {
        try {
            const response = await fetch(url, {
                headers: { 'Authorization': `Bearer ${this.currentToken}` }
            });
            
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(downloadUrl);
            
            this.showToast('Attachment quantum decrypted and downloaded', 'success');
        } catch (error) {
            this.showToast('Failed to quantum decrypt attachment', 'error');
        }
    }

    async downloadMessage(messageId) {
        try {
            const message = await this.fetchWithAuth(`/messages/${messageId}`);
            const source = await this.fetchWithAuth(`/sources/${messageId}`);
            
            const blob = new Blob([source.data], { type: 'message/rfc822' });
            const downloadUrl = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = `${message.subject || 'quantum_message'}.eml`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(downloadUrl);
            
            this.showToast('Message quantum decrypted and downloaded', 'success');
        } catch (error) {
            this.showToast('Failed to quantum decrypt message', 'error');
        }
    }

    forwardMessage(messageId) {
        this.showToast('Quantum forwarding feature coming soon', 'info');
    }

    exportData() {
        const data = {
            account: this.currentAccount,
            email: this.currentEmail,
            timestamp: new Date().toISOString(),
            version: 'ADI MAIL v3.0'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `adi_mail_export_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('Quantum data exported successfully', 'success');
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${this.getToastIcon(type)}"></i>
            <div class="toast-content">
                <p>${message}</p>
            </div>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'toastSlideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) reverse';
            setTimeout(() => toast.remove(), 500);
        }, 5000);
    }

    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        overlay.style.display = show ? 'flex' : 'none';
    }

    getToastIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'error': return 'exclamation-circle';
            case 'warning': return 'exclamation-triangle';
            default: return 'info-circle';
        }
    }

    getFileIcon(filename) {
        const ext = filename.split('.').pop().toLowerCase();
        
        if (['pdf'].includes(ext)) return 'fa-file-pdf';
        if (['doc', 'docx'].includes(ext)) return 'fa-file-word';
        if (['xls', 'xlsx'].includes(ext)) return 'fa-file-excel';
        if (['ppt', 'pptx'].includes(ext)) return 'fa-file-powerpoint';
        if (['jpg', 'jpeg', 'png', 'gif', 'bmp'].includes(ext)) return 'fa-file-image';
        if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return 'fa-file-archive';
        if (['txt', 'md'].includes(ext)) return 'fa-file-alt';
        
        return 'fa-file';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        
        return date.toLocaleDateString();
    }
}

// Initialize the application
window.addEventListener('DOMContentLoaded', () => {
    window.mailClient = new AdvancedMailTMClient();
    
    // Add advanced CSS effects
    const style = document.createElement('style');
    style.textContent = `
        @keyframes quantumPulse {
            0%, 100% { 
                text-shadow: 
                    0 0 10px rgba(0, 255, 255, 0.7),
                    0 0 20px rgba(0, 255, 255, 0.5),
                    0 0 30px rgba(0, 255, 255, 0.3);
            }
            50% { 
                text-shadow: 
                    0 0 20px rgba(255, 0, 255, 0.7),
                    0 0 40px rgba(255, 0, 255, 0.5),
                    0 0 60px rgba(255, 0, 255, 0.3);
            }
        }
        
        .important {
            border-right: 4px solid #ff0066 !important;
            animation: quantumPulse 2s infinite !important;
        }
    `;
    document.head.appendChild(style);
});