let stompClient = null;

let user = null;

let connected = false;

function Connect() {

    user = document.getElementById('uname').value;

    if (user.trim() === "") {

        alert("Enter username");

        return;
    }

    const socket = new SockJS('/ws');

    stompClient = Stomp.over(socket);

    stompClient.debug = null;

    stompClient.reconnect_delay = 5000;

    stompClient.connect({}, function(frame) {

        console.log("Connected:", frame);

        connected = true;

        document.getElementById('loginDiv').style.display = 'none';

        document.getElementById('Div2').style.display = 'flex';

        stompClient.subscribe('/topic/messages', function(message) {

            console.log("Received:", message.body);

            const msg = JSON.parse(message.body);

            const messageList = document.getElementById('messageList');

            const li = document.createElement('li');

            li.innerHTML = `
                <strong>${msg.sender}</strong>: 
                ${msg.content}
                <br>
                <small>
                    ${new Date(msg.timestamp).toLocaleTimeString()}
                </small>
            `;

            messageList.appendChild(li);

            messageList.scrollTop = messageList.scrollHeight;
        });

        console.log("Subscribed Successfully");
    });
}

function sendMessage() {

    if (!connected) {

        alert("WebSocket not connected yet");

        return;
    }

    const messageInput = document.getElementById('messageInput');

    const message = messageInput.value;

    if (message.trim() === "") {
        return;
    }

    const chatMessage = {

        sender: user,
        content: message,
        timestamp: new Date().toISOString(),
        type: "CHAT"
    };

    stompClient.send(
        "/app/sendMessage",
        {},
        JSON.stringify(chatMessage)
    );

    messageInput.value = "";
}