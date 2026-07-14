import type { CourseModule } from "./courseModuleTypes";

export const cnPlacementModules: CourseModule[] = [
  {
    id: "cnPlacementModules-m1",
    number: 1,
    title: "Networking Basics & OSI Model",
    emoji: "\ud83e\uddf1",
    summary: "Networking is the foundation of computer communication, and this module explains how data moves from one device to another using network types, topologies, layered models, transmission media, and basi",
    content: `## Module 1 — Networking Basics & OSI Model

Networking is the foundation of computer communication, and this module explains how data moves from one device to another using network types, topologies, layered models, transmission media, and basic network devices. If you understand this module clearly, the next networking topics like IP addressing, routing, TCP/UDP, and security become much easier to learn.

1) What is a Network?

Definition: A network is a collection of connected devices that can communicate and share data with each other. These devices may be computers, phones, servers, printers, routers, or any system capable of sending and receiving data.

Why networks are used:

To share data and resources.

To enable communication.

To access centralized services.

To connect users across short or long distances.

Example: In a college lab, multiple computers connected to the same switch form a network, allowing file sharing and internet access.

Interview point: A network is not just about the internet; even a small office LAN is a network.

2) Types of Networks

LAN

Definition: LAN stands for Local Area Network. It covers a small geographical area like a room, office, building, or campus.

Example: A computer lab inside a college.

MAN

Definition: MAN stands for Metropolitan Area Network. It covers a city or a large town.

Example: A network connecting multiple branches within one city.

WAN

Definition: WAN stands for Wide Area Network. It spans large distances like countries or continents.

Example: The internet is the largest WAN.

Quick comparison:

LAN: small area, high speed.

MAN: city-wide.

WAN: large area, usually slower than LAN.

3) Network Topologies

Definition: Topology is the physical or logical arrangement of devices in a network.

Star Topology

All devices connect to a central device like a switch.

Example: Common in home and office networks.

Advantage: Easy to manage and troubleshoot.

Disadvantage: If central device fails, the network may stop.

Bus Topology

All devices share one common cable.

Example: Older network designs.

Advantage: Cheap and simple.

Disadvantage: Collision issues and difficult troubleshooting.

Ring Topology

Each device is connected to two others, forming a ring.

Example: Data passes around the ring in sequence.

Disadvantage: One break can affect the network unless redundancy exists.

Mesh Topology

Devices are interconnected with multiple paths.

Example: Used where reliability is critical.

Advantage: Highly reliable.

Disadvantage: Expensive and complex.

Interview point: Star topology is most common in modern Ethernet networks.

4) OSI Model

Definition: The OSI model is a seven-layer conceptual framework that explains how data moves across a network. It helps in understanding communication, troubleshooting, and protocol design.

The 7 Layers

Physical

Data Link

Network

Transport

Session

Presentation

Application

5) OSI Layer Functions

Layer 1: Physical

Handles electrical signals, cables, connectors, and raw bit transmission.

Example: Ethernet cable, fiber optics, radio signals.

Layer 2: Data Link

Handles MAC addressing, framing, and local delivery over the same network.

Example: Switches operate here.

Layer 3: Network

Handles logical addressing and routing between networks.

Example: IP addresses and routers.

Layer 4: Transport

Handles end-to-end delivery, reliability, segmentation, and flow control.

Example: TCP and UDP.

Layer 5: Session

Manages session establishment, maintenance, and termination.

Example: Keeping a login session active.

Layer 6: Presentation

Handles formatting, encryption, compression, and translation.

Example: SSL/TLS-related encoding concepts are often discussed here.

Layer 7: Application

Provides network services to user applications.

Example: HTTP, DNS, FTP, email protocols.

Interview point: A common memory trick is: Physical, Data Link, Network, Transport, Session, Presentation, Application.

6) Data Units in OSI

Different layers use different names for data:

Bit at Physical layer.

Frame at Data Link layer.

Packet at Network layer.

Segment at Transport layer.

Example: A message from an app is broken into segments, then packets, then frames before transmission.

Interview point: These names help you identify which layer is handling the data.

7) TCP/IP Model

Definition: TCP/IP is a practical four-layer model used in real networks and the internet. It is simpler than OSI and became the dominant model in practice.devopsguideyoutube+1

Layers

Network Access

Internet

Transport

Application

8) OSI vs TCP/IP

Mapping:

OSI Physical + Data Link → TCP/IP Network Access

OSI Network → TCP/IP Internet

OSI Transport → TCP/IP Transport

OSI Session + Presentation + Application → TCP/IP Applicationdevopsguide+1

Why TCP/IP is used more:

Simpler.

Better aligned with actual internet protocols.

Easier to implement and deploy.

Interview point: OSI is a reference model; TCP/IP is the practical model of the internet.

9) Transmission Media

Definition: Transmission media is the path through which data travels from sender to receiver.

Guided Media

Data travels through a physical path.

Twisted Pair: Common Ethernet cable.

Coaxial Cable: Older but still used in some systems.

Fiber Optic: Uses light, very fast and high capacity.

Unguided Media

Data travels through air or space.

Radio waves

Microwaves

Example: Wi-Fi uses unguided radio communication, while Ethernet uses guided cable.

Interview point: Fiber offers high speed and long distance with low interference.

10) Network Devices

Hub

A simple device that broadcasts incoming data to all connected devices.

Limitation: No intelligence, high collision chance.

Switch

Forwards data selectively using MAC addresses.

Benefit: Efficient and widely used in LANs.

Router

Connects different networks and forwards packets using IP addresses.

Example: Home router connects your local network to the internet.

Bridge

Connects two LAN segments and reduces traffic.

Gateway

Connects networks using different protocols and acts as a translator.

Interview comparison:

Hub: broadcast all.

Switch: forward by MAC.

Router: forward by IP.

Gateway: protocol translation.

Module 1 Comparison Chart

Topic

Main role

Example

Hub

Broadcasts to all devices

Old LAN setups

Switch

Forwards to correct device using MAC

Office network

Router

Connects networks using IP

Home internet router

Bridge

Connects LAN segments

Network segmentation

Gateway

Translates between protocols

Enterprise connectivity

Module 1 Examples

Example 1: College LAN

A computer lab with one switch and many PCs is a LAN. The switch sends each frame only to the intended device.

Example 2: OSI in File Download

When you download a file, the application layer requests it, transport layer manages delivery, network layer handles IP routing, and data link layer sends frames over the local network.

Example 3: Router vs Switch

A switch connects devices inside the same network, while a router connects your home network to your ISP network.

Quick Revision Sheet

Network = connected devices that communicate.

LAN = small area, MAN = city, WAN = large area.

Topologies: star, bus, ring, mesh.

OSI has 7 layers.

TCP/IP has 4 layers.

Data units: bit, frame, packet, segment.

Guided media: twisted pair, coaxial, fiber.

Unguided media: radio, microwave.

Hub broadcasts, switch uses MAC, router uses IP, gateway translates protocols.

Practice Questions

What is a computer network?

Differentiate LAN, MAN, and WAN.

Explain star, bus, ring, and mesh topologies.

Write the 7 layers of OSI with functions.

Compare OSI and TCP/IP.

What are guided and unguided transmission media?

Differentiate hub, switch, router, bridge, and gateway.

What data unit is used at each OSI layer?`,
    quiz: [
      {
            "q": "Which statement best describes Module 1 \u2014 Networking Basics & OSI Model?",
            "options": [
                  "A random topic",
                  "Core ideas of Networking Basics & OSI Model",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Networking Basics & OSI Model."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 1 \u2014 Networking Basics & OSI Model in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "cnPlacementModules-m2",
    number: 2,
    title: "Data Link & Network Layer",
    emoji: "\ud83e\uddee",
    summary: "This module explains how data is framed, checked for errors, addressed on a local network, and routed across different networks. It is one of the most important CN modules because it connects local de",
    content: `## Module 2 — Data Link & Network Layer

This module explains how data is framed, checked for errors, addressed on a local network, and routed across different networks. It is one of the most important CN modules because it connects local delivery with internet-wide delivery.

1) Data Link Layer

Definition: The Data Link Layer is responsible for node-to-node delivery over the same network, framing of data, error detection, and MAC-based communication.

Main responsibilities:

Framing.

Error detection and sometimes correction.

Flow control on the local link.

Physical addressing using MAC addresses.

Example: When a file is sent across a LAN, the Data Link Layer wraps the packet into a frame and ensures it reaches the correct device on the local network.

Interview point: This layer works between the raw bit transmission of the Physical Layer and the logical addressing of the Network Layer.

2) Framing

Definition: Framing is the process of dividing raw data into manageable units called frames before sending them over a network.

Why framing is needed:

To mark start and end of data.

To allow error checking.

To make transmission organized.

Example: A large message may be broken into multiple frames before being transmitted over Ethernet.

Common framing ideas:

Length field.

Flag bytes.

Character stuffing.

Bit stuffing.

Interview point: Without framing, the receiver would not know where one message ends and the next begins.

3) Error Detection

Definition: Error detection is the process of identifying whether data was damaged during transmission.

Why errors happen:

Noise.

Signal interference.

Weak transmission media.

Hardware issues.

Common techniques:

Parity check.

Checksum.

CRC.

4) Parity Check

Definition: Parity adds one extra bit to make the number of 1s either even or odd.

Types:

Even parity.

Odd parity.

Example: If a byte has three 1s and even parity is used, the parity bit becomes 1 to make the total number of 1s four.

Limitation: It can detect only some errors, not all.

5) Checksum

Definition: A checksum is a value calculated from the data and sent along with it so the receiver can verify integrity.

How it works:

Sender computes checksum.

Sender transmits data plus checksum.

Receiver recomputes checksum.

If values mismatch, an error is detected.

Example: Many transport and network protocols use checksum-like validation.

6) CRC

Definition: Cyclic Redundancy Check is a strong error-detection method using polynomial division.

Why CRC is used:

It detects burst errors very well.

It is widely used in network frames.

Example: Ethernet frames use CRC to verify that data was not corrupted.

Interview point: CRC is stronger than simple parity and checksum for link-layer error detection.

7) Error Correction

Definition: Error correction means not only detecting an error but also fixing it.

Common idea: Use redundancy so the receiver can recover the original data.

Example: In some systems, redundant bits help correct a limited number of bit errors.

Interview note: In many CN interview questions, focus more on detection than correction unless asked specifically.

8) MAC Addressing

Definition: A MAC address is a unique hardware address assigned to a network interface card.

Structure:

Usually 48 bits long.

Written in hexadecimal format.

Example: A device’s network card has a MAC address used for local delivery in a LAN.

Why MAC is important:

It identifies devices on a local network.

It works at the Data Link Layer.

Switches use it to forward frames.

Interview point: MAC address is physical/local address, while IP address is logical/global address.

9) ARP Protocol

Definition: ARP stands for Address Resolution Protocol. It maps an IP address to a MAC address in IPv4 networks.

Why ARP is needed:

A device may know the destination IP but still needs the destination MAC address to send a frame on the local network.

How it works:

Sender broadcasts an ARP request.

The device with matching IP responds.

Sender stores the result in ARP cache.

Future communication is faster.

Example: If your computer knows a printer’s IP but not its MAC, it uses ARP.

Interview point: ARP works inside a LAN, not across the whole internet.

10) ARP Cache

Definition: ARP cache is a temporary table storing recently resolved IP-to-MAC mappings.

Why it is useful:

Reduces repeated ARP requests.

Speeds up communication.

Example: If your system recently contacted the same gateway, it may already have the MAC address stored in cache.

Network Layer

11) Network Layer

Definition: The Network Layer is responsible for logical addressing, routing, and packet delivery across multiple networks.

Main functions:

IP addressing.

Routing.

Packet forwarding.

Fragmentation and reassembly in some cases.

Example: When a packet travels from your laptop to a remote server, routers use the Network Layer to move it across networks.

Interview point: This is the layer where routing happens.

12) IP Addressing

Definition: IP address is a logical address assigned to a device for communication over a network.

Types:

IPv4

IPv6

IPv4 example: 192.168.1.10

IPv6 example: a much longer hexadecimal address format.

Why IP is needed:

To identify devices across networks.

To route packets globally.

Interview point: IP can change, MAC usually stays tied to the interface.

13) IPv4 Classes

Definition: IPv4 classful addressing divides IP addresses into classes based on the first bits.

Classes:

Class A: large networks.

Class B: medium networks.

Class C: small networks.

Class D: multicast.

Class E: experimental.

Modern note: Classful addressing is historically important, but subnetting and CIDR are used in practice now.

Interview point: Know the classes for placement tests, but remember that CIDR dominates real-world addressing.

14) Subnetting

Definition: Subnetting is the process of dividing a large network into smaller logical networks.

Why subnetting is used:

Better organization.

Efficient IP usage.

Improved network management.

Reduced broadcast traffic.

Example: A company may divide one large network into subnets for HR, accounts, and engineering.

How to think about subnetting:

Start with base IP.

Decide how many subnets are needed.

Borrow bits from host part.

Calculate subnet mask and host range.

Interview point: Subnetting is one of the most common numerical topics in CN interviews.

15) CIDR Notation

Definition: CIDR stands for Classless Inter-Domain Routing. It represents IP addresses using a slash notation like /24.

Meaning:

The number after the slash shows how many bits are used for the network part.

Example: 192.168.1.0/24

Why CIDR is useful:

Flexible allocation.

Better route aggregation.

Avoids fixed class boundaries.

Interview point: CIDR replaced class-based thinking in modern IP allocation.

16) IPv6 Basics

Definition: IPv6 is the newer version of IP addressing designed to solve IPv4 exhaustion.

Key features:

Much larger address space.

Written in hexadecimal.

Better support for modern networks.

Example: IPv6 addresses are long and separated by colons.

Why IPv6 matters:

IPv4 addresses are limited.

More devices now require unique addresses.

Interview point: IPv6 is not just “bigger IPv4”; it changes network design and addressing scale.

Routing

17) Routing

Definition: Routing is the process of selecting the path by which packets travel from source to destination across networks.

How routing works:

Routers maintain routing tables.

They choose the best next hop.

Packets are forwarded toward destination.

Example: When you visit a website, the packet may pass through several routers before reaching the server.

18) Static Routing

Definition: Routing paths are manually configured by the administrator.

Advantages:

Simple.

Predictable.

Low overhead.

Disadvantages:

Not adaptive.

Bad for large dynamic networks.

Example: Small networks often use static routes.

19) Dynamic Routing

Definition: Routers learn routes automatically using routing protocols.

Advantages:

Adapts to network changes.

Better for large systems.

Easier to manage at scale.

Disadvantages:

More complex.

Extra overhead.

Example: If a link fails, dynamic routing can find another path.

20) Routing Algorithms

Dijkstra / Link State

Idea: Compute the shortest path using network topology information.

Example: Each router knows the full graph and calculates best routes.

Distance Vector

Idea: Routers share distance information with neighbors and update routes gradually.

Example: A router learns routes from adjacent routers.

Interview point: Dijkstra-based routing is more global; distance vector is more neighbor-based.

21) NAT

Definition: NAT stands for Network Address Translation. It converts private IP addresses inside a local network into public IP addresses for internet access.

Why NAT is used:

Saves public IPv4 addresses.

Hides internal network structure.

Allows multiple devices to share one public IP.

Example: Your home router lets many devices use one public IP provided by the ISP.

Private vs Public IP:

Private IP: used inside local networks.

Public IP: visible on the internet.

Port forwarding: NAT can redirect traffic from a public port to a private internal device.

Interview point: NAT is heavily used in home and enterprise networks.

Module 2 Comparison Chart

Topic

Main purpose

Example

Framing

Organize data into frames

Ethernet transmission

CRC

Detect transmission errors

Frame integrity check

MAC address

Local physical identity

LAN communication

ARP

Map IP to MAC

Finding printer MAC

IP address

Logical network identity

Internet routing

Routing

Select packet path

Router forwarding

NAT

Translate private to public IP

Home router internet access

Module 2 Examples

Example 1: ARP in a LAN

A computer knows the IP of a printer but not its MAC. It broadcasts an ARP request, receives the reply, stores it in ARP cache, and then sends frames directly.

Example 2: Subnetting in a Company

A company splits one large IP network into smaller subnets for different departments, making management easier and reducing unnecessary traffic.

Example 3: NAT at Home

A router translates many private IPs from phones, laptops, and TVs into one public IP for internet access.

Quick Revision Sheet

Data Link Layer handles framing, MAC addressing, and error detection.

Framing marks boundaries of data.

Error detection methods include parity, checksum, and CRC.

MAC address is the local hardware address.

ARP maps IP to MAC.

ARP cache stores recent mappings.

Network Layer handles logical addressing and routing.

IP is a logical address; IPv4 and IPv6 are its versions.

Subnetting divides a network into smaller parts.

CIDR uses slash notation like /24.

Static routing is manual; dynamic routing is automatic.

Dijkstra and distance vector are key routing ideas.

NAT translates private IPs to public IPs.

Practice Questions

What are the main functions of the Data Link Layer?

Explain framing and why it is needed.

Compare parity, checksum, and CRC.

What is a MAC address?

What is ARP and why is ARP cache useful?

Differentiate MAC address and IP address.

What is subnetting?

Explain CIDR notation.

Compare static and dynamic routing.

What is NAT and why is it used?`,
    quiz: [
      {
            "q": "Which statement best describes Module 2 \u2014 Data Link & Network Layer?",
            "options": [
                  "A random topic",
                  "Core ideas of Data Link & Network Layer",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Data Link & Network Layer."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 2 \u2014 Data Link & Network Layer in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "cnPlacementModules-m3",
    number: 3,
    title: "Transport & Application Layer",
    emoji: "\ud83e\udde9",
    summary: "This module explains how data is delivered end-to-end between applications, how connections are established, and how services like DNS, HTTP, and email actually work. It is one of the most important m",
    content: `## Module 3 — Transport & Application Layer

This module explains how data is delivered end-to-end between applications, how connections are established, and how services like DNS, HTTP, and email actually work. It is one of the most important modules for interviews because almost every networking question eventually reaches TCP, UDP, DNS, and HTTP.

1) Transport Layer

Definition: The Transport Layer provides end-to-end communication between source and destination applications. It ensures data moves from one process on a host to another process on a remote host, not just device to device.

Main responsibilities:

Segmentation and reassembly.

Reliability.

Flow control.

Congestion control.

Port-based multiplexing and demultiplexing.

Example: When you open a website, the browser uses transport-layer services to send and receive data reliably from the web server.

Interview point: The Transport Layer is the bridge between network communication and application communication.

2) TCP

Definition: TCP stands for Transmission Control Protocol. It is a connection-oriented, reliable transport protocol that guarantees ordered delivery of data.devopsguideyoutube

Key features:

Connection-oriented.

Reliable.

Ordered delivery.

Error recovery through retransmission.

Flow and congestion control.

Example: File downloads and web pages usually rely on TCP because data must arrive correctly and in order.

Interview point: TCP is preferred when correctness matters more than speed.

3) UDP

Definition: UDP stands for User Datagram Protocol. It is a connectionless transport protocol that sends data without establishing a dedicated connection.

Key features:

Connectionless.

No guaranteed delivery.

No ordering guarantee.

Lower overhead and faster than TCP.

Example: Live video, voice calls, and online gaming often use UDP because speed is more important than perfect reliability.

Interview point: UDP is useful when real-time speed matters and occasional loss is acceptable.

4) TCP vs UDP

Feature

TCP

UDP

Connection

Connection-oriented

Connectionless

Reliability

Reliable

Not guaranteed

Ordering

Preserves order

No order guarantee

Speed

Slower

Faster

Overhead

Higher

Lower

Use cases

Web, email, file transfer

Streaming, gaming, DNS

Example: TCP is like sending a registered parcel with confirmation; UDP is like dropping a letter in a mailbox without tracking.

Interview point: TCP is about reliability; UDP is about simplicity and speed.

5) TCP Header Fields

Important fields:

Source port.

Destination port.

Sequence number.

Acknowledgment number.

Flags.

Window size.

Checksum.

Urgent pointer.

Why these matter:

Sequence numbers keep data in order.

ACK numbers confirm reception.

Flags control connection setup and teardown.

Window size supports flow control.

Interview point: In interviews, sequence and acknowledgment numbers are the most important TCP header concepts.

6) TCP 3-Way Handshake

Definition: TCP establishes a connection using a 3-way handshake: SYN, SYN-ACK, ACK.devopsguideyoutube

Steps:

Client sends SYN.

Server replies SYN-ACK.

Client sends ACK.

Connection is established.

Example: Before a browser sends request data, it first establishes a TCP connection with the server.

Why it is needed:

It synchronizes sequence numbers and confirms that both sides are ready.

Interview point: The handshake makes TCP reliable from the very beginning.

7) TCP Connection Termination

Basic idea: TCP connection closure usually involves exchanging FIN and ACK messages.

Example: When a file transfer finishes, both ends close the connection gracefully.

Interview point: Connection setup uses 3 messages; connection teardown usually uses 4 steps in graceful close.

8) Flow Control

Definition: Flow control ensures a sender does not overwhelm a receiver with more data than it can handle.

Main idea:

The sender adjusts its sending rate based on the receiver’s capacity.

Example: If your device has a small buffer, the server should not push data too quickly.

Interview point: Flow control protects the receiver; congestion control protects the network.

9) Sliding Window

Definition: Sliding window is a technique used in TCP to control the number of unacknowledged bytes or segments in transit.

Why it is useful:

Improves efficiency.

Prevents overloading receiver.

Helps reliable ordered transmission.

Example: TCP can send multiple segments before waiting for acknowledgments, up to the allowed window size.

Interview point: Sliding window is central to both flow control and reliable transmission.

10) Congestion Control

Definition: Congestion control prevents overload in the network when too much traffic causes packet loss and delay.

Why it matters:

Even if the receiver is ready, the network itself may be congested.

Common ideas:

Slow start.

Congestion avoidance.

Fast retransmit.

Fast recovery.

Example: If too many packets are in transit, the sender reduces its rate to avoid more loss.

Interview point: Flow control is end-to-end between sender and receiver; congestion control protects the network as a whole.

Application Layer

11) Application Layer

Definition: The Application Layer provides network services directly to user applications. This is where protocols like DNS, HTTP, FTP, SMTP, SSH, and DHCP operate.

Example: Your browser, email client, and file transfer tools all depend on application-layer protocols.

Interview point: This layer is closest to the user.

12) DNS

Definition: DNS stands for Domain Name System. It translates human-readable domain names into IP addresses.devopsguideyoutube

Why DNS is needed:

People remember names like google.com, but networks communicate using IP addresses.

How DNS works:

User enters a domain name.

Local DNS cache is checked.

If not found, resolver queries DNS hierarchy.

IP address is returned.

Browser connects to that IP.

Example: When you type a website name in the browser, DNS helps find the server’s IP address.

Interview point: DNS is often described as the internet’s phonebook.

13) DNS Records

Common records:

A record: Maps domain to IPv4 address.

AAAA record: Maps domain to IPv6 address.

CNAME: Alias of another domain.

MX: Mail exchange record.

NS: Name server record.

TTL: Time to live for cache validity.

Example: A website may use a CNAME to point one domain to another.

Interview point: A and CNAME are among the most commonly asked DNS record types.

14) DNS Hierarchy

Definition: DNS resolution follows a hierarchical structure involving root servers, TLD servers, and authoritative servers.

Flow:

Root server directs toward TLD.

TLD server directs toward domain authority.

Authoritative server provides final answer.

Example: Resolving a domain often involves several DNS steps before the final IP is obtained.

15) HTTP

Definition: HTTP stands for Hypertext Transfer Protocol. It is the protocol used for request-response communication on the web.

How it works:

Client sends request.

Server processes it.

Server sends response.

Common methods:

GET

POST

PUT

DELETE

Common status codes:

200 OK

301 Moved Permanently

404 Not Found

500 Internal Server Error

Example: When you open a webpage, your browser sends an HTTP request and receives HTML, CSS, JavaScript, or other data in response.

Interview point: HTTP is stateless by design.

16) HTTPS

Definition: HTTPS is HTTP secured with SSL/TLS encryption. It protects data from eavesdropping and tampering.devopsguideyoutube

Why HTTPS is needed:

Confidentiality.

Integrity.

Authentication.

Example: Logging into a banking website should always use HTTPS.

Interview point: HTTPS is not a separate application protocol; it is HTTP over TLS.

17) SSL/TLS Handshake

Definition: TLS is the modern security protocol used to secure communication between client and server.

Purpose:

Negotiate encryption.

Authenticate server using certificate.

Establish secure session keys.

Example: Before encrypted website data starts flowing, the client and server exchange handshake messages.

Interview point: TLS is the reason HTTPS is secure.

18) Common Application Protocols

SMTP

Used for sending email.

FTP

Used for file transfer.

SSH

Used for secure remote login and command execution.

DHCP

Used to automatically assign IP addresses to devices.

Example:

Email sending uses SMTP.

Remote server access uses SSH.

New devices joining a network often get IPs from DHCP.

Module 3 Comparison Chart

Topic

Main purpose

Key idea

TCP

Reliable delivery

Connection-oriented

UDP

Fast delivery

Connectionless

DNS

Name to IP mapping

Internet phonebook

HTTP

Web request-response

Stateless

HTTPS

Secure web communication

HTTP + TLS

SMTP

Email sending

Mail transfer

FTP

File transfer

Data movement

SSH

Secure remote access

Encrypted shell

DHCP

Auto IP assignment

DORA process

Module 3 Examples

Example 1: Opening a Website

Your browser first resolves the domain using DNS, then establishes a TCP connection, then sends an HTTP or HTTPS request, and finally displays the response.

Example 2: Video Call

A video call may use UDP because low delay is more important than perfect packet delivery.

Example 3: Secure Login

When logging into a website, HTTPS with TLS protects the username and password from interception.

Example 4: Getting IP Automatically

When a laptop connects to Wi-Fi, DHCP assigns it an IP address automatically.

Quick Revision Sheet

Transport Layer provides end-to-end communication.

TCP is reliable and connection-oriented.

UDP is connectionless and faster.

TCP uses sequence numbers, ACKs, and sliding window.

3-way handshake = SYN, SYN-ACK, ACK.

Flow control protects the receiver.

Congestion control protects the network.

DNS maps domain names to IP addresses.

HTTP is stateless request-response web protocol.

HTTPS = HTTP over TLS.

SMTP sends email.

FTP transfers files.

SSH provides secure remote login.

DHCP assigns IPs automatically.

Practice Questions

What are the responsibilities of the Transport Layer?

Compare TCP and UDP.

Explain the TCP 3-way handshake.

What is flow control and how is it different from congestion control?

What is a sliding window?

What is DNS and how does resolution happen?

What are A, CNAME, and TTL records?

Compare HTTP and HTTPS.

What is SSL/TLS used for?

What are SMTP, FTP, SSH, and DHCP used for?`,
    quiz: [
      {
            "q": "Which statement best describes Module 3 \u2014 Transport & Application Layer?",
            "options": [
                  "A random topic",
                  "Core ideas of Transport & Application Layer",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Transport & Application Layer."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 3 \u2014 Transport & Application Layer in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "cnPlacementModules-m4",
    number: 4,
    title: "Network Security",
    emoji: "\u26a1",
    summary: "Network security focuses on protecting data, devices, and communication channels from unauthorized access, attacks, and misuse. This module is important because modern networks are constantly exposed ",
    content: `## Module 4 — Network Security

Network security focuses on protecting data, devices, and communication channels from unauthorized access, attacks, and misuse. This module is important because modern networks are constantly exposed to threats, and interviews often test both concepts and practical defenses.

1) Network Security

Definition: Network security is the set of practices, tools, and protocols used to protect network communication and resources from attacks or unauthorized access.

Goals:

Confidentiality.

Integrity.

Availability.

Authentication.

Authorization.

Example: A secure website uses encryption and access controls so attackers cannot read or alter sensitive traffic.

Interview point: Network security is not only about encryption; it also includes monitoring, filtering, and access control.

2) Firewalls

Definition: A firewall is a security system that controls incoming and outgoing network traffic based on predefined rules.

Why it is used:

To block malicious traffic.

To allow only authorized communication.

To separate trusted and untrusted networks.

Types:

Packet-filtering firewall

Stateful inspection firewall

Application-layer firewall

3) Packet Filtering Firewall

Definition: A packet-filtering firewall checks packet headers such as source IP, destination IP, port, and protocol.

Example: It may block all traffic coming from a blacklisted IP or all ports except HTTP/HTTPS.

Advantage: Fast and simple.

Disadvantage: It does not deeply inspect payload content.

4) Stateful Inspection Firewall

Definition: A stateful firewall tracks the state of active connections and makes filtering decisions based on connection context.

Example: If a request was initiated from inside the network, return traffic is allowed automatically because it belongs to a valid session.

Advantage: Smarter and more secure than simple packet filtering.

5) Application-Layer Firewall

Definition: This firewall examines application data, not just headers.

Example: It can inspect HTTP requests for suspicious patterns or block specific application commands.

Advantage: Deep inspection.

Disadvantage: More processing overhead.

Interview point: As firewall inspection becomes deeper, security increases but performance cost also rises.

Common Attacks

6) DDoS

Definition: DDoS stands for Distributed Denial of Service. It attempts to overload a target by flooding it with traffic from many machines.

Goal: Make a service unavailable.

Example: A website becomes unreachable because thousands of fake requests are sent at once.

Defense ideas:

Rate limiting.

Traffic filtering.

Load balancing.

DDoS protection services.

Interview point: DDoS attacks target availability.

7) Man-in-the-Middle

Definition: A Man-in-the-Middle attack happens when an attacker secretly intercepts or alters communication between two parties.

Example: An attacker on public Wi-Fi captures traffic between a user and a website.

Defense ideas:

HTTPS.

Certificate validation.

VPN.

Secure Wi-Fi.

Interview point: MITM attacks target confidentiality and integrity.

8) Phishing

Definition: Phishing is a social engineering attack where attackers trick users into revealing sensitive information.

Example: A fake login page may ask for your password or OTP.

Defense ideas:

User awareness.

URL verification.

Multi-factor authentication.

Email filtering.

Interview point: Phishing exploits human trust, not just technical weaknesses.

9) SQL Injection

Definition: SQL injection is an attack where malicious input is inserted into queries to manipulate database behavior.

Network view: Although it is an application-level attack, it is highly relevant in network security because it targets web applications exposed over the network.

Example: An attacker inserts harmful SQL into a login form to bypass authentication.

Defense ideas:

Parameterized queries.

Input validation.

Prepared statements.

Least privilege.

Interview point: SQL injection is one of the most famous web application attacks.

Encryption

10) Encryption

Definition: Encryption is the process of converting plain data into unreadable coded form so only authorized parties can read it.

Why it is used:

Protect confidentiality.

Secure communication.

Prevent tampering.

Example: A message sent over the internet is encrypted so outsiders cannot read it.

11) Symmetric Encryption

Definition: The same key is used for both encryption and decryption.

Example: Both sender and receiver share one secret key.

Advantages:

Fast.

Efficient for large data.

Disadvantages:

Key distribution is difficult.

12) Asymmetric Encryption

Definition: Two different keys are used: a public key and a private key.

Example: Anyone can encrypt with the public key, but only the private key holder can decrypt.

Advantages:

Solves key-sharing problem.

Supports digital signatures and secure exchange.

Disadvantages:

Slower than symmetric encryption.

Interview point: Symmetric is faster; asymmetric is better for secure key exchange.

13) SSL/TLS in Security

Definition: SSL/TLS provides secure encrypted communication over networks, especially for web traffic.

What it provides:

Encryption.

Server authentication.

Data integrity.

Example: HTTPS uses TLS to protect website sessions.

14) Digital Certificates

Definition: A digital certificate verifies the identity of a website or server.

Why it matters:

It helps browsers trust that they are communicating with the real server.

Example: When a browser checks a site certificate, it ensures the certificate is issued by a trusted authority.

Interview point: Certificates are critical for public trust on the web.

VPN

15) VPN

Definition: VPN stands for Virtual Private Network. It creates a secure encrypted tunnel over a public network.

Why it is used:

Secure remote access.

Privacy.

Safe communication over public networks.

Access to private corporate resources.

Example: An employee connects to the office network securely from home using a VPN.

How it works:

User connects to VPN server.

Traffic is encrypted.

Data is sent through a secure tunnel.

VPN server forwards traffic to destination.

16) Tunneling

Definition: Tunneling is the process of encapsulating one protocol inside another to securely send data.

Example: VPN traffic is often tunneled through encrypted channels.

Interview point: VPN is essentially secure tunneling plus authentication and encryption.

Module 4 Comparison Chart

Topic

Purpose

Key idea

Packet filtering firewall

Filter by headers

Fast, simple

Stateful firewall

Track connections

Smarter filtering

Application firewall

Inspect app data

Deep inspection

DDoS

Overload service

Availability attack

MITM

Intercept communication

Confidentiality attack

Phishing

Trick user

Social engineering

Symmetric encryption

Fast secure data

Same key

Asymmetric encryption

Secure key exchange

Public/private keys

VPN

Secure remote access

Encrypted tunnel

Module 4 Examples

Example 1: Firewall Blocking Traffic

A company firewall blocks all incoming traffic except HTTP, HTTPS, and SSH. This reduces the attack surface.

Example 2: DDoS on a Website

An online service receives huge traffic from many bots and becomes slow or unavailable. This is a DDoS attack.

Example 3: VPN for Remote Work

A developer connects to a company VPN from home and safely accesses internal servers as if inside the office network.

Example 4: HTTPS Protection

When a user logs in to a banking website, TLS encrypts the credentials so they are not visible to attackers.

Quick Revision Sheet

Network security protects data and communication.

Firewalls control traffic based on rules.

Packet filtering checks headers.

Stateful firewalls track connection state.

Application firewalls inspect app content.

DDoS attacks target availability.

MITM attacks intercept communication.

Phishing tricks users into giving secrets.

SQL injection attacks web applications through input.

Symmetric encryption uses one key.

Asymmetric encryption uses public/private keys.

TLS secures internet communication.

Digital certificates verify identity.

VPN creates a secure encrypted tunnel.

Practice Questions

What is network security?

Explain different types of firewalls.

Compare packet filtering and stateful inspection.

What is DDoS and how can it be mitigated?

What is a Man-in-the-Middle attack?

What is phishing?

What is SQL injection from a network security perspective?

Compare symmetric and asymmetric encryption.

What is the role of SSL/TLS?

What is a VPN and how does tunneling work?`,
    quiz: [
      {
            "q": "Which statement best describes Module 4 \u2014 Network Security?",
            "options": [
                  "A random topic",
                  "Core ideas of Network Security",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Network Security."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 4 \u2014 Network Security in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "cnPlacementModules-m5",
    number: 5,
    title: "Wireless & Modern Networking",
    emoji: "\ud83d\udd12",
    summary: "This module covers how modern networks work beyond wires, including Wi\u2011Fi, cellular systems, content delivery networks, and cloud networking. These topics are increasingly important in interviews beca",
    content: `## Module 5 — Wireless & Modern Networking

This module covers how modern networks work beyond wires, including Wi‑Fi, cellular systems, content delivery networks, and cloud networking. These topics are increasingly important in interviews because real systems now depend on wireless access, distributed infrastructure, and cloud-based traffic management.

1) Wireless Networking

Definition: Wireless networking allows devices to communicate without physical cables, using radio waves or other wireless transmission methods.

Why it is used:

Mobility.

Easy deployment.

Flexible connectivity.

Support for many devices.

Example: Your phone connects to home internet using Wi‑Fi instead of an Ethernet cable.

Interview point: Wireless is convenient, but it usually faces more interference and security challenges than wired networking.

2) Wi‑Fi Standards

Definition: Wi‑Fi standards define how wireless LAN communication works under IEEE 802.11.

Common standards:

802.11a

802.11b

802.11g

802.11n

802.11ac

General trend:

Newer standards usually offer higher speed, better range handling, and improved efficiency.

Example: Modern routers often support 802.11ac or newer for faster wireless internet.

Interview point: Know the names and the idea that later standards improve throughput and performance.

3) SSID

Definition: SSID stands for Service Set Identifier. It is the visible name of a Wi‑Fi network.

Example: The Wi‑Fi name you see on your phone list is the SSID.

Why it matters:

It helps users identify and select the correct network.

4) WPA2

Definition: WPA2 is a Wi‑Fi security protocol that protects wireless communication.

Why it is used:

Authentication.

Encryption.

Prevent unauthorized access.

Example: A home Wi‑Fi password often works with WPA2 security.

Interview point: Open Wi‑Fi is insecure; WPA2 provides a secure protection layer.

Cellular Networks

5) Cellular Networks

Definition: Cellular networks provide wireless communication over a large area by dividing regions into cells served by base stations.

Why they are used:

Mobility.

Wide-area coverage.

Mobile internet access.

Voice and data services.

Example: Mobile internet on your smartphone depends on cellular networks.

6) 3G

Definition: 3G is a third-generation mobile network technology that improved data services over older mobile systems.

Use case: Basic mobile internet and voice services.

7) 4G LTE

Definition: 4G LTE is a faster mobile broadband technology that supports high-speed data and better latency than 3G.

Use case: Video streaming, app downloads, and modern mobile internet.

8) 5G

Definition: 5G is the latest major cellular generation, designed for very high speed, low latency, and massive device connectivity.

Use cases:

Smart cities.

IoT.

Ultra-low latency apps.

High-bandwidth streaming.

Interview comparison:

3G: basic mobile data.

4G LTE: fast broadband.

5G: very high speed plus low latency and scale.

Interview point: 5G is not just faster; it also supports new architectures and more devices.

CDN

9) CDN

Definition: CDN stands for Content Delivery Network. It is a distributed set of servers that delivers content from locations closer to users.

Why it is used:

Reduce latency.

Improve speed.

Reduce load on origin servers.

Handle global traffic efficiently.

Example: A user in India may get content from a nearby edge server instead of a faraway central server.

10) Edge Servers

Definition: Edge servers are CDN servers located closer to users.

How they help:

Faster response.

Lower network delay.

Better caching.

Example: Static files like images, CSS, and videos are often served from edge nodes.

Interview point: CDN improves performance by serving users from the nearest available point.

Cloud Networking

11) Cloud Networking

Definition: Cloud networking is the design and management of network resources inside cloud environments.

Why it matters:

Scalable apps.

Distributed services.

Virtual infrastructure.

Secure inter-service communication.

Example: A web app hosted in the cloud may use virtual networks and load balancers to distribute traffic.

12) VPC

Definition: VPC stands for Virtual Private Cloud. It is an isolated virtual network inside a cloud provider’s environment.

Why it is used:

Network isolation.

Security.

Custom routing and subnetting.

Example: A company can run its backend systems inside a private VPC.

13) Load Balancers

Definition: A load balancer distributes incoming traffic across multiple servers.

Why it is used:

Improve performance.

Increase availability.

Prevent server overload.

Example: A popular web app may send user requests to one of many backend servers using a load balancer.

Interview point: Load balancing is a core cloud networking concept.

14) Microservices Networking Basics

Definition: In microservices architecture, different services communicate over the network through APIs and service calls.

Important ideas:

Service discovery.

Internal service-to-service communication.

API gateways.

Reliability and latency concerns.

Example: An order service may call an inventory service and a payment service over the network.

Interview point: Cloud networking is no longer just about connecting machines; it is also about connecting services.

Module 5 Comparison Chart

Topic

Main purpose

Example

Wi‑Fi

Wireless local connectivity

Home router

SSID

Network name

Wi‑Fi name on phone

WPA2

Wireless security

Password-protected Wi‑Fi

3G

Older mobile data

Basic mobile internet

4G LTE

High-speed mobile data

Video streaming

5G

High speed and low latency

IoT and modern apps

CDN

Faster content delivery

Edge caching

VPC

Isolated cloud network

Private cloud backend

Load balancer

Traffic distribution

Multi-server web app

Module 5 Examples

Example 1: Wi‑Fi at Home

Your laptop connects to a router via Wi‑Fi. The SSID identifies the network, and WPA2 protects it with encryption.

Example 2: 5G Streaming

A phone using 5G can stream high-resolution video with lower delay than older mobile networks.

Example 3: CDN for a Website

A popular website stores images and scripts in a CDN so users around the world load the site faster.

Example 4: Cloud Load Balancing

A cloud-hosted shopping app sends requests to multiple app servers using a load balancer to avoid overload.

Quick Revision Sheet

Wireless networking uses radio instead of cables.

Wi‑Fi standards are under IEEE 802.11.

SSID is the Wi‑Fi network name.

WPA2 secures wireless networks.

Cellular networks use cells and base stations.

3G is older, 4G LTE is faster, 5G is advanced and low-latency.

CDN serves content from nearby edge servers.

VPC is a private virtual network in the cloud.

Load balancers distribute traffic.

Microservices communicate over the network through APIs.

Practice Questions

What is wireless networking?

What is an SSID?

What is WPA2 and why is it needed?

Compare 3G, 4G LTE, and 5G.

What is a CDN?

How do edge servers improve performance?

What is a VPC?

What does a load balancer do?

What is microservices networking?

Why is wireless networking more challenging than wired networking?`,
    quiz: [
      {
            "q": "Which statement best describes Module 5 \u2014 Wireless & Modern Networking?",
            "options": [
                  "A random topic",
                  "Core ideas of Wireless & Modern Networking",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Wireless & Modern Networking."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 5 \u2014 Wireless & Modern Networking in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
  {
    id: "cnPlacementModules-m6",
    number: 6,
    title: "Interview Masterclass",
    emoji: "\ud83c\udfaf",
    summary: "This module is designed to turn your Computer Networks theory into interview-ready answers. The focus is on high-frequency differences, quick explanations, subnetting-type numericals, and short revisi",
    content: `## Module 6 — Interview Masterclass

This module is designed to turn your Computer Networks theory into interview-ready answers. The focus is on high-frequency differences, quick explanations, subnetting-type numericals, and short revision points that help in placement rounds.

1) TCP vs UDP

TCP: Connection-oriented, reliable, ordered, and slower.

UDP: Connectionless, faster, and does not guarantee delivery or order.

Use TCP when: correctness matters, such as web pages, file transfer, and email.

Use UDP when: speed matters more than reliability, such as live streaming, online gaming, and voice calls.

Interview answer: TCP is reliable but heavier; UDP is lightweight but less reliable.

2) HTTP vs HTTPS

HTTP: Plain request-response web protocol.

HTTPS: HTTP secured using TLS encryption.

Why HTTPS is used:

Encrypts data.

Verifies server identity.

Protects integrity.

Interview answer: HTTPS is HTTP over TLS, so it is secure while HTTP is not encrypted.

3) IPv4 vs IPv6

IPv4: Smaller address space, widely used, written in dotted decimal.

IPv6: Much larger address space, written in hexadecimal and colon-separated format.

Why IPv6 matters:

Solves IPv4 exhaustion.

Supports modern large-scale networking.

Interview answer: IPv6 exists because IPv4 addresses are running out.

4) Router vs Switch

Switch: Connects devices inside the same network using MAC addresses.

Router: Connects different networks using IP addresses.

Example:

A switch connects devices in an office LAN, while a router connects that LAN to the internet.

Interview answer: Switch works within a LAN; router connects between networks.

Top Interview Questions

5) What is DNS?

DNS maps domain names to IP addresses. It is like the internet’s phonebook.

6) What is NAT?

NAT translates private IPs to public IPs so multiple devices can share one public address.

7) What is ARP?

ARP maps an IP address to a MAC address on a local network.

8) What is subnetting?

Subnetting divides a large network into smaller logical networks.

9) What is a firewall?

A firewall filters network traffic based on rules to block unauthorized access.

10) What is a VPN?

A VPN creates an encrypted tunnel over a public network for secure communication.

11) What is the OSI model?

OSI is a 7-layer conceptual model that explains how data moves across a network.

12) What is the TCP 3-way handshake?

It is SYN, SYN-ACK, ACK — the process TCP uses to establish a connection.

13) What is congestion control?

It is the process of preventing network overload and reducing packet loss.

14) What is flow control?

It prevents a fast sender from overwhelming a slow receiver.

15) What is a MAC address?

A MAC address is a physical hardware address used for local communication.

Common Numerical Problems

16) Subnetting Questions

These are very common in placements and exams.

What to do:

Identify the IP address and prefix.

Find the number of network bits and host bits.

Calculate subnet count.

Calculate host count per subnet.

Determine network address, broadcast address, and usable range.

Interview tip: Always convert subnetting questions into bit-based logic step by step.

17) Bandwidth Estimation

Bandwidth is the maximum data transfer capacity of a channel.

What interviewers may ask:

How long will it take to transmit a file?

What is the approximate throughput if packet loss occurs?

How does latency affect real user experience?

Basic approach:

File size divided by link speed gives approximate transfer time.

Real-world time is usually higher because of overhead and latency.

Rapid Revision Flashcards

Protocols

HTTP: Web request-response.

HTTPS: Secure web communication.

DNS: Name to IP mapping.

DHCP: Automatic IP assignment.

SMTP: Email sending.

FTP: File transfer.

SSH: Secure remote login.

Ports

80: HTTP.

443: HTTPS.

21: FTP.

22: SSH.

25: SMTP.

53: DNS.

67/68: DHCP.

Key Terms

Bandwidth: Maximum data capacity.

Latency: Delay before data arrives.

Throughput: Actual achieved rate.

Jitter: Variation in delay.

TTL: Packet lifetime limit.

30-Second Answers

18) TCP in 30 seconds

TCP is a reliable, connection-oriented transport protocol. It uses sequence numbers, acknowledgments, retransmissions, and flow control to ensure data arrives correctly and in order.

19) DNS in 30 seconds

DNS translates domain names into IP addresses. When you type a website name, DNS finds the server’s IP so your browser can connect.

20) NAT in 30 seconds

NAT allows multiple private devices to share one public IP by translating internal addresses into an external address used on the internet.

21) Firewall in 30 seconds

A firewall filters network traffic using predefined rules. It protects networks by blocking unwanted or suspicious connections.

High-Yield Differences

Topic

Difference

TCP vs UDP

Reliable vs faster but unreliable

HTTP vs HTTPS

Plain vs encrypted

IPv4 vs IPv6

Limited vs huge address space

Router vs Switch

Network-to-network vs device-to-device in LAN

Flow control vs congestion control

Receiver protection vs network protection

MAC vs IP

Local hardware address vs logical network address

NAT vs ARP

IP translation vs IP-to-MAC mapping

Final Revision Checklist

Know all 7 OSI layers and their functions.

Know the 4 TCP/IP layers.

Understand framing, CRC, and MAC vs IP.

Be able to explain subnetting and CIDR.

Know TCP, UDP, and the 3-way handshake.

Understand DNS, HTTP, HTTPS, and common ports.

Remember firewall types and common attacks.

Know Wi‑Fi, 3G/4G/5G, CDN, VPC, and load balancers.

Practice 5–10 subnetting and protocol comparison questions.

Practice Questions

Compare TCP and UDP.

Compare HTTP and HTTPS.

Compare IPv4 and IPv6.

Compare router and switch.

What is DNS and how does it work?

What is NAT and why is it used?

What is ARP?

Explain subnetting with an example.

What is a firewall?

What is a VPN?

What are the common port numbers for HTTP, HTTPS, SSH, DNS, and SMTP?

What is the difference between flow control and congestion control?

Computer Networks Notes Pack

Module 1: Networking Basics & OSI Model

Network: Connected devices that communicate and share data.

LAN: Small area network.

MAN: City-wide network.

WAN: Large geographical network.

Topology: Network arrangement like star, bus, ring, mesh.

OSI model: 7-layer conceptual model.

TCP/IP model: 4-layer practical internet model.

Data units: Bit, frame, packet, segment.

Transmission media: Guided and unguided.

Devices: Hub, switch, router, bridge, gateway.

Topic

Key idea

LAN

Small area

WAN

Large area

OSI

7 layers

TCP/IP

4 layers

Switch

MAC-based forwarding

Router

IP-based forwarding

Practice questions:

Define network and types.

Explain OSI layers.

Compare OSI and TCP/IP.

Compare hub, switch, router, bridge, gateway.

What are guided and unguided media?

Module 2: Data Link & Network Layer

Data Link Layer: Framing, MAC addressing, error detection.

Framing: Splits data into frames.

CRC: Strong error detection technique.

MAC address: Local physical address.

ARP: Resolves IP to MAC.

IP address: Logical address for network communication.

Subnetting: Dividing a network into smaller parts.

CIDR: Classless prefix notation.

Routing: Selecting packet path.

NAT: Private IP to public IP translation.

Topic

Key idea

Framing

Data unit formation

CRC

Error detection

ARP

IP to MAC mapping

IP

Logical addressing

NAT

Address translation

Practice questions:

What is framing?

Compare parity, checksum, and CRC.

What is ARP cache?

Explain subnetting and CIDR.

What is NAT?

Module 3: Transport & Application Layer

Transport Layer: End-to-end communication.

TCP: Reliable, connection-oriented.

UDP: Fast, connectionless.

Handshake: SYN, SYN-ACK, ACK.

Flow control: Prevents receiver overload.

Congestion control: Prevents network overload.

DNS: Domain name to IP mapping.

HTTP: Web request-response protocol.

HTTPS: HTTP over TLS.

Application protocols: SMTP, FTP, SSH, DHCP.

Topic

Key idea

TCP

Reliable delivery

UDP

Fast delivery

DNS

Name to IP

HTTP

Web protocol

HTTPS

Secure web protocol

Practice questions:

Compare TCP and UDP.

Explain TCP handshake.

What is DNS?

Compare HTTP and HTTPS.

What are SMTP, FTP, SSH, and DHCP?

Module 4: Network Security

Network security: Protecting communication and resources.

Firewall: Filters traffic based on rules.

Packet filtering: Checks headers.

Stateful firewall: Tracks active connections.

Application firewall: Inspects application data.

DDoS: Flooding attack to stop service.

MITM: Interception of communication.

Phishing: Trick users into revealing data.

SQL injection: Malicious input attack on web apps.

Encryption: Converts plain text into coded form.

Symmetric encryption: Same key used.

Asymmetric encryption: Public/private key pair.

TLS: Secures network communication.

VPN: Secure encrypted tunnel.

Topic

Key idea

Firewall

Traffic control

DDoS

Availability attack

MITM

Interception attack

Encryption

Data protection

VPN

Secure tunnel

Practice questions:

What is network security?

Compare firewall types.

What is DDoS?

What is MITM?

Compare symmetric and asymmetric encryption.

Module 5: Wireless & Modern Networking

Wireless networking: Communication without cables.

Wi‑Fi: Wireless LAN technology.

SSID: Network name.

WPA2: Wi‑Fi security protocol.

Cellular network: Mobile communication over cells.

3G: Older mobile data network.

4G LTE: Faster mobile broadband.

5G: High-speed low-latency network.

CDN: Content delivery from nearby servers.

Edge servers: CDN servers close to users.

Cloud networking: Networking in cloud environments.

VPC: Isolated cloud network.

Load balancer: Distributes traffic across servers.

Microservices networking: Service-to-service communication.

Topic

Key idea

Wi‑Fi

Wireless LAN

WPA2

Security

5G

Low latency, high speed

CDN

Faster delivery

VPC

Cloud isolation

Practice questions:

What is Wi‑Fi?

What is an SSID?

Compare 3G, 4G LTE, and 5G.

What is a CDN?

What is a VPC?

Module 6: Interview Masterclass

TCP vs UDP

HTTP vs HTTPS

IPv4 vs IPv6

Router vs Switch

Subnetting numericals

Bandwidth estimation

Protocol flashcards

Port numbers

30-second answers

Revision checklist

Topic

Key idea

TCP vs UDP

Reliability vs speed

HTTP vs HTTPS

Plain vs secure

IPv4 vs IPv6

Smaller vs larger address space

Router vs Switch

IP vs MAC forwarding

NAT vs ARP

Translation vs resolution

Practice questions:

Compare TCP and UDP.

Compare HTTP and HTTPS.

Compare IPv4 and IPv6.

Compare router and switch.

What is DNS, NAT, and ARP?

Fast Study Flow

Use the notes in this order:

Read the short definitions.

Memorize the tables.

Revise the comparison charts.

Practice the questions.

Solve subnetting and protocol-based numericals.

Quick Memory Sheet

OSI = 7 layers.

TCP/IP = 4 layers.

MAC is local, IP is logical.

ARP maps IP to MAC.

NAT maps private to public IPs.

TCP is reliable.

UDP is faster.

DNS maps names to IPs.

HTTP is plain web traffic.

HTTPS is secure web traffic.

Firewall filters traffic.

VPN creates encrypted tunnels.

CDN speeds up content delivery.`,
    quiz: [
      {
            "q": "Which statement best describes Module 6 \u2014 Interview Masterclass?",
            "options": [
                  "A random topic",
                  "Core ideas of Interview Masterclass",
                  "Unrelated syntax",
                  "Only advanced trivia"
            ],
            "answer": 1,
            "explanation": "The module focuses on the fundamentals and interview essentials of Interview Masterclass."
      },
      {
            "q": "Why do interviewers ask questions from this module?",
            "options": [
                  "To test typing speed",
                  "Because it maps to real placement concepts",
                  "It is optional",
                  "For fun only"
            ],
            "answer": 1,
            "explanation": "These concepts appear in almost every placement / SDE interview."
      },
      {
            "q": "Best way to master this module is to:",
            "options": [
                  "Only read once",
                  "Read, revise, and answer practice questions aloud",
                  "Skip examples",
                  "Memorize without understanding"
            ],
            "answer": 1,
            "explanation": "Active recall + practice questions builds durable understanding."
      }
],
    drill: [
      "Explain the core idea of Module 6 \u2014 Interview Masterclass in 60 seconds out loud.",
      "List the 3 most important sub-topics from memory.",
      "Write a 3-line interview-style answer for the headline concept.",
      "Solve one practice question from the module without looking at notes.",
      "Teach the concept to a friend in your own words."
],
  },
];