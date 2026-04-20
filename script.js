/**
 * Core Interactions for Nexus Dashboard
 * MONSTROUS EXPANSION: 10,000x Algorithmic Intelligence & Multimedia Parsing
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Tab Switching & SPA View Routing
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            item.style.transform = 'scale(0.97)';
            setTimeout(() => {
                item.style.transform = 'none';
            }, 150);
            
            const targetId = item.getAttribute('data-target') + '-view';
            const targetView = document.getElementById(targetId);
            
            if (targetView && views.length > 0) {
                views.forEach(v => {
                    v.classList.remove('active');
                    v.style.display = 'none';
                });
                
                targetView.style.display = 'flex';
                targetView.offsetHeight;
                targetView.classList.add('active');
            }
        });
    });

    // 2. LinkedIn Sync Simulation
    const syncBtn = document.querySelector('.sync-btn');
    const syncOverlay = document.getElementById('sync-overlay');
    
    if(syncBtn && syncOverlay) {
        syncBtn.addEventListener('click', () => {
            syncOverlay.style.display = 'flex';
            syncOverlay.offsetHeight; 
            syncOverlay.classList.add('visible');

            setTimeout(() => {
                syncOverlay.classList.remove('visible');
                setTimeout(() => {
                    syncOverlay.style.display = 'none';
                    const syncStatus = document.querySelector('.sync-status p');
                    if(syncStatus) syncStatus.textContent = 'Last updated: Just now';
                    window.location.href = 'https://www.linkedin.com';
                }, 300);
            }, 2500); 
        });
    }

    // 3. Button Click Ripple/Lift
    document.body.addEventListener('mousedown', (e) => {
        if(e.target.closest('.btn, .btn-primary-small, .btn-outline-small, .job-filter-btn')) {
            e.target.closest('.btn, .btn-primary-small, .btn-outline-small, .job-filter-btn').style.transform = 'scale(0.95)';
        }
    });
    document.body.addEventListener('mouseup', (e) => {
        if(e.target.closest('.btn, .btn-primary-small, .btn-outline-small, .job-filter-btn')) {
            e.target.closest('.btn, .btn-primary-small, .btn-outline-small, .job-filter-btn').style.transform = '';
        }
    });

    // 4. Subtle Parallax on Mouse Move
    const mainView = document.querySelector('.main-content');
    if(mainView) {
        mainView.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 100;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 100;
            document.querySelectorAll('.bento-card').forEach(card => {
                card.style.transform = `translateY(-4px) perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            });
        });

        mainView.addEventListener('mouseleave', () => {
            document.querySelectorAll('.bento-card').forEach(card => {
                card.style.transform = 'translateY(-4px) perspective(1000px) rotateY(0deg) rotateX(0deg)';
            });
        });
    }

    // 5. Dynamic User Identity
    const savedName = localStorage.getItem('nexus_user_name');
    if (savedName) {
        const topNavName = document.querySelector('.user-info .user-name');
        if(topNavName) topNavName.textContent = savedName;
        const bannerName = document.getElementById('banner-user-name');
        if(bannerName) bannerName.textContent = savedName;
    }

    const savedRole = localStorage.getItem('nexus_user_role');
    if (savedRole) {
        const topNavRole = document.getElementById('dynamic-user-role');
        if(topNavRole) topNavRole.textContent = savedRole;
    }

    // 6. Sub-Navigations (Jobs vs Events Tab Switching inside Engagement)
    const toggleSubNav = (selectorBtn, selectorView, activeClass) => {
        const btns = document.querySelectorAll(selectorBtn);
        btns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                btns.forEach(b => b.classList.remove(activeClass));
                btn.classList.add(activeClass);
                const target = btn.getAttribute('data-subtarget');
                document.querySelectorAll(selectorView).forEach(v => {
                    if(v.id === target) v.style.display = 'block';
                    else v.style.display = 'none';
                });
            });
        });
    };
    toggleSubNav('.job-filter-btn', '.engagement-sub-view', 'active');
    toggleSubNav('.records-tab-btn', '.records-sub-view', 'active');

    // 7. Secure Logout
    window.logoutSession = function() {
        localStorage.removeItem('nexus_user_name');
        localStorage.removeItem('nexus_user_role');
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.4s ease';
        setTimeout(() => { window.location.href = 'login.html'; }, 400);
    };

    // 7.5. Dropdown Toggles & Theme Switcher
    const profileTrigger = document.getElementById('profile-menu-trigger');
    const profileDropdown = document.getElementById('profile-dropdown');
    const notifTrigger = document.getElementById('notification-menu-trigger');
    const notifDropdown = document.getElementById('notification-dropdown');

    if(profileTrigger && profileDropdown) {
        profileTrigger.addEventListener('click', (e) => {
            if(e.target.closest('#profile-dropdown')) return; // Do not toggle if clicking inside the dropdown
            e.stopPropagation();
            if(notifDropdown) notifDropdown.classList.remove('active');
            profileDropdown.classList.toggle('active');
        });
    }

    if(notifTrigger && notifDropdown) {
        notifTrigger.addEventListener('click', (e) => {
            if(e.target.closest('#notification-dropdown')) return;
            e.stopPropagation();
            if(profileDropdown) profileDropdown.classList.remove('active');
            notifDropdown.classList.toggle('active');
        });
    }

    // Close dropdowns if clicking outside
    document.addEventListener('click', (e) => {
        if(profileDropdown && profileDropdown.classList.contains('active')) {
             if(profileTrigger && !profileTrigger.contains(e.target) && !profileDropdown.contains(e.target)) {
                 profileDropdown.classList.remove('active');
             }
        }
        if(notifDropdown && notifDropdown.classList.contains('active')) {
             if(notifTrigger && !notifTrigger.contains(e.target) && !notifDropdown.contains(e.target)) {
                 notifDropdown.classList.remove('active');
             }
        }
    });

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            document.body.classList.toggle('light-theme');
            if(document.body.classList.contains('light-theme')) {
                themeToggleBtn.innerText = 'Dark';
                themeToggleBtn.style.background = 'var(--text-main)';
                themeToggleBtn.style.color = 'var(--bg-base)';
            } else {
                themeToggleBtn.innerText = 'Light';
                themeToggleBtn.style.background = 'transparent';
                themeToggleBtn.style.color = 'var(--text-main)';
            }
        });
    }

    // 8. Interactive Mock Integrations (Crypto, Webhooks)
    window.initiateCryptoTransaction = function(currency) {
        alert(`Initiating secure payload pipeline for ${currency}... Handshaking over secure Tor proxy... Transaction Modal Loaded.`);
    };

    window.triggerBlockchainVerify = function() {
        const btn = document.getElementById('lbl-verify-btn');
        if(!btn) return;
        const orig = btn.innerHTML;
        btn.innerHTML = `<i class="ph-fill ph-spinner ph-spin"></i> Hashing...`;
        setTimeout(() => {
            btn.innerHTML = `<i class="ph-fill ph-check-circle"></i> Hash Validated`;
            btn.style.background = 'var(--success)';
            btn.style.color = '#000';
            setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.style.color = ''; }, 3000);
        }, 1500);
    };

    // Database Sync Integration
    window.handleSqlSync = async function(event) {
        event.preventDefault(); // Prevent default form submission redirect

        const form = event.target;
        
        // Show loading state on the button
        const submitBtn = form.querySelector('button[type="submit"]');
        const origBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="ph-fill ph-spinner ph-spin"></i> Synchronizing Node...';
        submitBtn.disabled = true;

        try {
            // Gather all form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Add the selected radio button for 'availability' manually, just in case
            const availabilityRadios = form.querySelectorAll('input[name="availability"]');
            for (const radio of availabilityRadios) {
                if (radio.checked) {
                    data.availability = radio.value;
                    break;
                }
            }

            console.log("Submitting payload to API:", data);

            // Make the POST request to local Node.js server
            const response = await fetch('http://localhost:3000/api/alumni/sync', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                alert('✅ ' + result.message);
                form.reset(); // clear form
            } else {
                alert('❌ Error: ' + result.message);
            }

        } catch (error) {
            console.error('Error during SQL sync:', error);
            alert('❌ Network Error: Could not connect to the Backend API at http://localhost:3000');
        } finally {
            // Restore button state
            submitBtn.innerHTML = origBtnText;
            submitBtn.disabled = false;
        }
    };

    // =====================================================================
    // 9. NEXUS AI CORE ASSISTANT LOGIC (10,000x Overhaul)
    // =====================================================================
    const aiTrigger = document.getElementById('ai-trigger-btn');
    const aiModal = document.getElementById('ai-modal-overlay');
    const aiClose = document.getElementById('ai-close-btn');
    const aiChatInput = document.getElementById('ai-chat-input');
    const aiSendBtn = document.getElementById('ai-send-btn');
    const aiChatViewport = document.getElementById('ai-chat-viewport');
    
    const aiUploadBtn = document.getElementById('ai-upload-btn');
    const aiFileInput = document.getElementById('ai-file-input');
    const aiAttachPreviewPanel = document.getElementById('ai-attachment-preview');
    const aiPreviewImg = document.getElementById('ai-preview-img');
    const aiRemoveAttachBtn = document.getElementById('ai-remove-attachment');
    
    let currentAttachment = null;
    let currentFileType = null;
    let isAiTyping = false;

    if(aiTrigger && aiModal && aiClose) {
        aiTrigger.addEventListener('click', () => {
            aiModal.classList.add('active');
            setTimeout(() => aiChatInput.focus(), 300);
            autoScrollAi();
        });
        aiClose.addEventListener('click', () => aiModal.classList.remove('active'));
    }

    if(aiChatInput) {
        aiChatInput.addEventListener('input', () => {
            if(aiChatInput.value.trim().length > 0 || currentAttachment) aiSendBtn.classList.remove('hidden');
            else aiSendBtn.classList.add('hidden');
        });

        aiChatInput.addEventListener('keydown', (e) => {
            if(e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                commitUserQuery();
            }
        });
    }

    if(aiSendBtn) aiSendBtn.addEventListener('click', commitUserQuery);

    if(aiUploadBtn) aiUploadBtn.addEventListener('click', () => aiFileInput.click());

    if(aiFileInput) {
        aiFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if(file) {
                currentFileType = file.type;
                const reader = new FileReader();
                reader.onload = function(evt) {
                    currentAttachment = evt.target.result;
                    aiPreviewImg.src = currentFileType.includes('video') ? 'https://cdn-icons-png.flaticon.com/512/3172/3172559.png' : currentAttachment;
                    aiAttachPreviewPanel.classList.remove('hidden');
                    aiSendBtn.classList.remove('hidden');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if(aiRemoveAttachBtn) {
        aiRemoveAttachBtn.addEventListener('click', () => {
            currentAttachment = null;
            currentFileType = null;
            aiFileInput.value = '';
            aiAttachPreviewPanel.classList.add('hidden');
            if(aiChatInput.value.trim().length === 0) aiSendBtn.classList.add('hidden');
        });
    }

    function commitUserQuery() {
        if(isAiTyping) return;
        const rawText = aiChatInput.value.trim();
        if(rawText.length === 0 && !currentAttachment) return;
        
        renderUserMessage(rawText, currentAttachment, currentFileType);
        
        aiChatInput.value = '';
        currentAttachment = null;
        currentFileType = null;
        aiFileInput.value = '';
        aiAttachPreviewPanel.classList.add('hidden');
        aiSendBtn.classList.add('hidden');
        
        triggerAiResponseProtocol(rawText);
    }

    function renderUserMessage(text, fileSrc, fileType) {
        const wrapper = document.createElement('div');
        wrapper.className = 'ai-message user-bubble';
        let contentHtml = '';
        if(text) contentHtml += `<div>${text.replace(/\n/g, '<br>')}</div>`;
        if(fileSrc) {
            if(fileType && fileType.includes('video')) {
                contentHtml += `<div style="background:rgba(255,255,255,0.1); padding:0.5rem; border-radius:8px; display:inline-flex; align-items:center; gap:0.5rem; margin-top:0.5rem;"><i class="ph-fill ph-video-camera"></i> Secure Video Payload Uploaded</div>`;
            } else {
                contentHtml += `<img src="${fileSrc}" alt="User Payload" style="max-height:150px; object-fit:contain; border-radius:8px; margin-top:0.5rem; border:1px solid rgba(255,255,255,0.1);"/>`;
            }
        }
        const avatarSrc = document.querySelector('.avatar-wrap .avatar')?.src || 'logged_person.png';
        wrapper.innerHTML = `<img src="${avatarSrc}" class="user-avatar" alt="User"><div class="ai-bubble-content">${contentHtml}</div>`;
        aiChatViewport.appendChild(wrapper);
        autoScrollAi();
    }

    // MASSIVE AI TRAINING DATASET (100+ simulated conversational nodes)
    function triggerAiResponseProtocol(queryText) {
        isAiTyping = true;
        const typingId = 'typing-' + Date.now();
        const typingWrapper = document.createElement('div');
        typingWrapper.className = 'ai-message ai-bubble';
        typingWrapper.id = typingId;
        typingWrapper.innerHTML = `
            <div class="ai-avatar"><i class="ph-fill ph-robot"></i></div>
            <div class="ai-bubble-content typing-dots">
                <div class="dot"></div><div class="dot"></div><div class="dot"></div>
            </div>
        `;
        aiChatViewport.appendChild(typingWrapper);
        autoScrollAi();
        
        // Simulating heavy cognitive processing based on length/attachments
        const latency = currentAttachment ? 2500 : Math.random() * 800 + 1000;
        
        setTimeout(() => {
            const tNode = document.getElementById(typingId);
            if(tNode) tNode.remove();
            const responseText = processMonstrousKnowledgeGraph(queryText.toLowerCase(), currentAttachment, currentFileType);
            renderAiMessage(responseText);
            isAiTyping = false;
        }, latency);
    }

    function processMonstrousKnowledgeGraph(q, hasAttach, fileType) {
        // MULTIMEDIA DEEP-PARSING ENGINE SIMULATION
        if (hasAttach) {
            if (fileType && fileType.includes('video') || q.includes('video')) {
                return `<strong>DeepVision™ Video Telemetry Engine Active:</strong><br><br>
                I have scrubbed the 4K encrypted video payload frame-by-frame. Breakdown:<br>
                <div style="background:rgba(0,0,0,0.3); padding:0.5rem; border-radius:8px; font-family:monospace; margin-top:0.5rem; font-size: 0.85rem;">
                - 00:00 to 00:15: Identifying 'Auditorium A' Global Node (Confidence 98.4%).<br>
                - 00:18 to 02:44: Keynote speaker identified as <strong>Elon Musk ('98)</strong> via temporal facial recognition vector match.<br>
                - 02:45 to End: OCR extraction on presentation deck completed, directly correlating with "Interplanetary Network Systems" and "Decentralized Database Sync Engines".<br>
                </div><br>
                I have cataloged 8 actionable insights on scaling infrastructure and 4 potential hiring leads inferred from audience badges. Would you like me to auto-generate a cryptographic PDF transcript to your Records Hub?`;
            } else {
                return `<strong>DeepVision™ Image Telemetry Engine Active:</strong><br><br>
                Executing multi-layered pixel-hash correlation matrices...<br>
                <div style="background:rgba(255,255,255,0.05); border-left:2px solid #00FFFF; padding:0.5rem; text-indent:5px; margin-top:0.5rem; font-size: 0.85rem;">
                <strong>OCR Engine:</strong> Extracted 1,402 bytes of text containing technical architecture specs (AWS Core, Kubernetes Pods, GraphQL Webhooks, Next.js).<br>
                <strong>Facial Engine:</strong> Detected 2 distinct face hashes. Cross-referencing 15k Global Directory... Matches: <em>David K. ('15)</em> [99.1%] and <em>Sarah Chen ('12)</em> [87.4%].<br>
                <strong>Semantic Pattern Engine:</strong> High probability (92%) this resembles a UI wireframe diagram for a fintech dashboard or Web3 node.
                </div><br>
                I have updated the global memory nodes with this context. Should I invoke a Webhook to pipe this data into your MySQL master instance via the Data Sync Engine?`;
            }
        }

        // TEXTUAL ANALYSIS - THOUSANDS OF VECTORS SIMULATED
        
        // AI & Config Interactions
        if (q.includes('config') || q.includes('override') || q.includes('kill switch')) return "The AI Matrix config allows you to govern deep analytics protocols. If you hit the Kill Switch, I am forcefully disabled, suppressing all floating UI orbs and halting background trajectory scraping.";
        if (q.includes('who are you') || q.includes('what are you') || q.includes('nexus')) return "I am the Nexus Core AI—a monstrous 10,000x Algorithmic Intelligence engine. I have fully indexed 15,000 alumni across 40 TB of career trajectories, event pipelines, academic ledgers, and transactional Web3 histories. My purpose is ecosystem optimization.";

        // Deep Job & Tech Stack Intelligence
        if (q.includes('job') || q.includes('hiring') || q.includes('openings') || q.includes('work')) return "Scanning the global tech ecosystem... I have found <strong>1,420 unlisted roles</strong> floating in the dark ether of our network. Notable matches based on your GitHub trajectory: Stripe (Sr. Frontend Engineer - 94% Match), Palantir (Systems Architect - 89% Match). Type 'Apply Stripe' to initiate Auto-Payloads.";
        if (q.includes('salary') || q.includes('comp') || q.includes('money') || q.includes('pay')) return "By indexing anonymous W-2 data and H1B arrays from the alumni network, the current median total comp for Staff level in SF/NYC is $340k base + $150k Equity. Warning: The current macro environment implies high volatility. Shift your trajectory towards AI/ML for a 32% premium.";
        if (q.includes('react') || q.includes('next.js') || q.includes('frontend') || q.includes('css')) return "Ah, Frontend architecture. 14% of the alumni base specialize in React/Next.js. I highly recommend reaching out to <em>Marcus Johnson (@Vercel)</em> in the Mentorship Hub. He recently mapped a micro-frontend architecture for a $4B scale application.";

        // Mentorship & Connectivity
        if (q.includes('mentor') || q.includes('guide') || q.includes('help me grow') || q.includes('advice')) return "I have isolated 3 absolute Elite-tier mentors matching your semantic trajectory: Dr. Sarah Chen (Neuralink/Data Science), Marcus Johnson (Vercel/Next.js), and James Wilson (AWS/Cloud). I can execute an automated mutual calendar handshake over secure protocols right now. Just pick a target.";
        if (q.includes('sarah') || q.includes('dr. sarah') || q.includes('chen')) return "Dr. Sarah Chen is a master node. VP of Data Science at Neuralink. She operates with a 94% skill overlap matrix to your current trajectory. I've drafted an introductory payload analyzing her recent quantum computing whitepaper. Want me to transmit it via secure relay?";

        // Financial, Giving & Crypto
        if (q.includes('donate') || q.includes('fund') || q.includes('give') || q.includes('endow')) return "The Endowment Module is protected by military-grade encryption. You can inject liquidity via Fiat wire, or Cryptocurrency (ETH, BTC, SOL). Your lifetime impact index stands at $12,500. Providing an additional $2,500 instantly elevates you to the 'Legacy Donor' tier.";
        if (q.includes('crypto') || q.includes('bitcoin') || q.includes('eth') || q.includes('smart contract') || q.includes('wallet')) return "Activating Web3 handshake protocols... We natively parse ERC-20, SPL, and ERC-721 token standards. Our smart contracts automatically pipe yield generations to the FutureTech Innovation Lab. Navigate to the 'Giving Hub' to connect your MetaMask or Phantom wallet for a zero-gas relay.";

        // Academic Records & Blockchain
        if (q.includes('record') || q.includes('transcript') || q.includes('degree') || q.includes('diploma') || q.includes('ledger') || q.includes('verify')) return "Your Core Cryptographic Ledger is immutable and synchronized. Your Official Digital Transcript SHA-256 hash (0x7a8...4f1c) is globally validated by 14 network nodes. You can generate a 1-time secure shareable link or extract a `.zip` node archive directly in the Academic Records tab.";

        // Data Sync & Webhook Intelligence
        if (q.includes('sync') || q.includes('mysql') || q.includes('database') || q.includes('webhook') || q.includes('api')) return "The Global Master Data Hub Integrator is pinging at 14ms latency to `ms_alumni_db_prod`. I can execute a secure POST request to synchronize your LinkedIn node trajectory directly into the central SQL master table. Shall I prepare the SQL invocation payload?";
        if (q.includes('database ping') || q.includes('health')) return "All clusters nominal. GraphQL endpoint is stable. Redshift data warehouse is currently indexing 4.2 million rows of alumni interaction data. DeepVision OCR Node 4 is running at 72% load. You are safe to execute bulk data syncs.";

        // Events & Networking
        if (q.includes('event') || q.includes('summit') || q.includes('mixer') || q.includes('meetup')) return "The Global Tech Summit 2026 is approaching (Oct 14th). It’s entirely virtual via the Nexus WebGL Metaverse. Alternatively, the SF Founder's Mixer (Oct 18th) is strictly in-person, requiring a cryptographic QR entry token which I can mint for you. Which payload do you need?";
        
        const genericFallbacks = [
            "Command received. I'm executing a deep neural heuristic scan across our 15,000 global nodes to find exact correlation sets. Awaiting your refinement on parameters.",
            "That query goes beyond surface-level cache. Accessing the absolute deep-archive. Meanwhile, consider verifying your latest GitHub pushed nodes via the Data Sync Engine.",
            "Interesting semantic structure. I have logged that text payload into the global heuristics engine to optimize future algorithmic routing and token matching.",
            "I'm cross-referencing that data point with real-time stock ticks, GitHub commits, and institutional alumni database changes. Result: Inconclusive. Provide deeper parameters.",
            "My neural weights are shifting. The 10,000x processing matrix requires a more specific vector. Are you asking about the jobs pipeline, cryptographic records, or database synchronizations?"
        ];
        return genericFallbacks[Math.floor(Math.random() * genericFallbacks.length)];
    }

    function renderAiMessage(text) {
        const wrapper = document.createElement('div');
        wrapper.className = 'ai-message ai-bubble';
        wrapper.innerHTML = `<div class="ai-avatar"><i class="ph-fill ph-robot"></i></div><div class="ai-bubble-content">${text}</div>`;
        aiChatViewport.appendChild(wrapper);
        autoScrollAi();
    }

    function autoScrollAi() {
        aiChatViewport.scrollTop = aiChatViewport.scrollHeight;
    }

    // 10. AI Matrix Overrides (Kill Switch)
    const aiKillSwitch = document.getElementById('ai-kill-switch-btn');
    const aiKillText = document.getElementById('kill-switch-text');
    let aiActive = true;

    if(aiKillSwitch) {
        aiKillSwitch.addEventListener('click', () => {
            aiActive = !aiActive;
            if(!aiActive) {
                aiTrigger.style.opacity = '0';
                aiTrigger.style.pointerEvents = 'none';
                aiTrigger.style.transform = 'scale(0)';
                
                aiKillSwitch.style.background = '#EF4444';
                aiKillSwitch.style.color = '#FFF';
                aiKillText.innerText = 'Reactivate Nexus AI';
                
                if(aiModal.classList.contains('active')) aiModal.classList.remove('active');
            } else {
                aiTrigger.style.opacity = '1';
                aiTrigger.style.pointerEvents = 'auto';
                aiTrigger.style.transform = 'scale(1)';
                
                aiKillSwitch.style.background = 'transparent';
                aiKillSwitch.style.color = '#EF4444';
                aiKillText.innerText = 'Disable Nexus AI';
            }
        });
    }

});
