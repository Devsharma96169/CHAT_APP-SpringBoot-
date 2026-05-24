package com.example.live_chat.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.live_chat.model.ChatMessage;

@Controller
public class ChatController {

    @GetMapping("/")
    public String home() {
        return "chat";
    }

    @MessageMapping("/sendMessage")

    @SendTo("/topic/messages")
    public ChatMessage receiveMessage(@Payload ChatMessage message) {
         System.out.println("METHOD HIT");

        System.out.println("Received: " + message.getContent());

        return message;
    }
}