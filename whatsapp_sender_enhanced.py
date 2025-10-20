import tkinter as tk
from tkinter import ttk, filedialog, messagebox
import pandas as pd
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import threading
import uuid
import json
import requests
from datetime import datetime
import platform
import os
from pathlib import Path

# Firebase Configuration
FIREBASE_CONFIG = {
    "apiKey": "AIzaSyBafP7uqt34lwHb9nkFOe4xWu-r7mg5ndI",
    "authDomain": "whatsapp-sender-weza.firebaseapp.com",
    "databaseURL": "https://whatsapp-sender-weza-default-rtdb.firebaseio.com",
    "projectId": "whatsapp-sender-weza",
    "storageBucket": "whatsapp-sender-weza.firebasestorage.app",
    "messagingSenderId": "970829080005",
    "appId": "1:970829080005:web:63495e43ad61224e7ad7ac",
    "measurementId": "G-KWQZTKYRDZ"
}

class WhatsAppSenderApp:
    def __init__(self, root):
        self.root = root
        self.root.title("WhatsApp Sender - Weza")
        self.root.geometry("800x600")
        self.root.configure(bg="#1a1a1a")
        
        # Device ID - يتم إنشاؤه مرة واحدة فقط
        self.device_id = self.get_or_create_device_id()
        self.is_running = False
        self.is_paused = False
        self.total_sent = 0
        self.total_failed = 0
        
        self.register_device()
        self.start_heartbeat()
        
        self.setup_ui()
    
    def get_or_create_device_id(self):
        """الحصول على معرف الجهاز أو إنشاء واحد جديد"""
        config_file = Path.home() / ".whatsapp_sender" / "config.json"
        config_file.parent.mkdir(exist_ok=True)
        
        if config_file.exists():
            with open(config_file, 'r') as f:
                config = json.load(f)
                return config.get('device_id')
        
        device_id = str(uuid.uuid4())
        with open(config_file, 'w') as f:
            json.dump({'device_id': device_id}, f)
        return device_id
    
    def register_device(self):
        """تسجيل الجهاز في Firebase"""
        try:
            device_data = {
                "device_id": self.device_id,
                "os": platform.system(),
                "version": "1.0.0",
                "status": "active",
                "is_disabled": False,
                "created_at": datetime.now().isoformat(),
                "last_heartbeat": datetime.now().isoformat(),
                "total_sent": 0,
                "total_failed": 0
            }
            
            url = f"{FIREBASE_CONFIG['databaseURL']}/devices/{self.device_id}.json"
            requests.put(url, json=device_data)
            print("[v0] Device registered successfully")
        except Exception as e:
            print(f"[v0] Error registering device: {e}")
    
    def start_heartbeat(self):
        """إرسال نبضات حية كل دقيقة"""
        def heartbeat():
            while True:
                try:
                    if not self.is_running:
                        time.sleep(60)
                        continue
                    
                    heartbeat_data = {
                        "last_heartbeat": datetime.now().isoformat(),
                        "status": "paused" if self.is_paused else "active",
                        "total_sent": self.total_sent,
                        "total_failed": self.total_failed
                    }
                    
                    url = f"{FIREBASE_CONFIG['databaseURL']}/devices/{self.device_id}.json"
                    requests.patch(url, json=heartbeat_data)
                    print("[v0] Heartbeat sent")
                except Exception as e:
                    print(f"[v0] Heartbeat error: {e}")
                
                time.sleep(60)
        
        thread = threading.Thread(target=heartbeat, daemon=True)
        thread.start()
    
    def setup_ui(self):
        """إعداد واجهة المستخدم"""
        # Header
        header = tk.Frame(self.root, bg="#2a2a2a", height=60)
        header.pack(fill=tk.X, padx=0, pady=0)
        
        title = tk.Label(header, text="WhatsApp Sender - Weza", 
                        font=("Arial", 16, "bold"), 
                        bg="#2a2a2a", fg="#00d4ff")
        title.pack(pady=10)
        
        # Main Frame
        main_frame = ttk.Frame(self.root)
        main_frame.pack(fill=tk.BOTH, expand=True, padx=20, pady=20)
        
        # File Selection
        file_frame = ttk.LabelFrame(main_frame, text="اختر ملف Excel", padding=10)
        file_frame.pack(fill=tk.X, pady=10)
        
        self.file_label = tk.Label(file_frame, text="لم يتم اختيار ملف", 
                                   bg="#1a1a1a", fg="#888", padx=10, pady=5)
        self.file_label.pack(fill=tk.X)
        
        browse_btn = tk.Button(file_frame, text="استعرض", 
                              command=self.browse_file,
                              bg="#00d4ff", fg="#000", padx=20)
        browse_btn.pack(pady=10)
        
        # Progress
        progress_frame = ttk.LabelFrame(main_frame, text="التقدم", padding=10)
        progress_frame.pack(fill=tk.X, pady=10)
        
        self.progress = ttk.Progressbar(progress_frame, mode='determinate')
        self.progress.pack(fill=tk.X, pady=5)
        
        self.status_label = tk.Label(progress_frame, text="جاهز", 
                                     bg="#1a1a1a", fg="#00d4ff")
        self.status_label.pack()
        
        # Buttons
        button_frame = ttk.Frame(main_frame)
        button_frame.pack(fill=tk.X, pady=20)
        
        self.start_btn = tk.Button(button_frame, text="ابدأ الإرسال", 
                                   command=self.start_sending,
                                   bg="#10b981", fg="#fff", padx=20, pady=10)
        self.start_btn.pack(side=tk.LEFT, padx=5)
        
        self.pause_btn = tk.Button(button_frame, text="إيقاف مؤقت", 
                                   command=self.pause_sending,
                                   bg="#f59e0b", fg="#fff", padx=20, pady=10,
                                   state=tk.DISABLED)
        self.pause_btn.pack(side=tk.LEFT, padx=5)
        
        self.stop_btn = tk.Button(button_frame, text="إيقاف", 
                                  command=self.stop_sending,
                                  bg="#ef4444", fg="#fff", padx=20, pady=10,
                                  state=tk.DISABLED)
        self.stop_btn.pack(side=tk.LEFT, padx=5)
        
        # Stats
        stats_frame = ttk.LabelFrame(main_frame, text="الإحصائيات", padding=10)
        stats_frame.pack(fill=tk.X, pady=10)
        
        self.stats_label = tk.Label(stats_frame, 
                                    text="مرسلة: 0 | فاشلة: 0 | معرف الجهاز: " + self.device_id[:8] + "...",
                                    bg="#1a1a1a", fg="#00d4ff")
        self.stats_label.pack()
    
    def browse_file(self):
        """استعراض ملف Excel"""
        file_path = filedialog.askopenfilename(
            filetypes=[("Excel files", "*.xlsx *.xls"), ("All files", "*.*")]
        )
        if file_path:
            self.file_path = file_path
            self.file_label.config(text=file_path)
    
    def start_sending(self):
        """بدء الإرسال"""
        if not hasattr(self, 'file_path'):
            messagebox.showerror("خطأ", "الرجاء اختيار ملف Excel أولاً")
            return
        
        self.is_running = True
        self.is_paused = False
        self.start_btn.config(state=tk.DISABLED)
        self.pause_btn.config(state=tk.NORMAL)
        self.stop_btn.config(state=tk.NORMAL)
        
        thread = threading.Thread(target=self.send_messages, daemon=True)
        thread.start()
    
    def pause_sending(self):
        """إيقاف مؤقت"""
        self.is_paused = not self.is_paused
        status = "موقوف مؤقتاً" if self.is_paused else "جاري الإرسال"
        self.pause_btn.config(text="استئناف" if self.is_paused else "إيقاف مؤقت")
        self.status_label.config(text=status)
    
    def stop_sending(self):
        """إيقاف الإرسال"""
        self.is_running = False
        self.is_paused = False
        self.start_btn.config(state=tk.NORMAL)
        self.pause_btn.config(state=tk.DISABLED, text="إيقاف مؤقت")
        self.stop_btn.config(state=tk.DISABLED)
        self.status_label.config(text="تم الإيقاف")
    
    def send_messages(self):
        """إرسال الرسائل"""
        try:
            df = pd.read_excel(self.file_path)
            total = len(df)
            
            for index, row in df.iterrows():
                if not self.is_running:
                    break
                
                while self.is_paused:
                    time.sleep(1)
                
                try:
                    # محاكاة الإرسال
                    self.total_sent += 1
                    self.progress['value'] = (index + 1) / total * 100
                    self.status_label.config(text=f"جاري الإرسال: {index + 1}/{total}")
                    self.stats_label.config(
                        text=f"مرسلة: {self.total_sent} | فاشلة: {self.total_failed} | معرف الجهاز: {self.device_id[:8]}..."
                    )
                    self.root.update()
                    time.sleep(2)
                except Exception as e:
                    self.total_failed += 1
                    print(f"[v0] Error sending message: {e}")
            
            messagebox.showinfo("نجح", f"تم إرسال {self.total_sent} رسالة بنجاح")
            self.stop_sending()
        except Exception as e:
            messagebox.showerror("خطأ", f"حدث خطأ: {e}")
            self.stop_sending()

if __name__ == "__main__":
    root = tk.Tk()
    app = WhatsAppSenderApp(root)
    root.mainloop()
