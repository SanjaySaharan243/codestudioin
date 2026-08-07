import type { CourseModule } from "./courseModuleTypes";

export const cnFreeModules: CourseModule[] = [
  {
    id: "cn-free-m1",
    number: 1,
    title: "Module 1 – Networking Fundamentals · Network Topologies",
    emoji: "📘",
    summary: "Covers Networking Fundamentals, Network Topologies, OSI Model.",
    content: `## Module 1 – Networking Fundamentals

### Networking Fundamentals

- A computer network is a collection of connected computers, servers, devices, and communication links used to share data and resources.
- A network protocol is a set of rules that defines how devices communicate.
- Communication between devices requires agreement about:
- Data format.
- Addressing.
- Transmission speed.
- Error handling.
- Delivery method.
- An IP address identifies a device or network interface logically.
- An IP address performs two main functions:
- Identifying the host or interface.
- Identifying its location in the network.
- A MAC address is a physical or hardware address assigned to a network interface.
- A packet is a unit of data transmitted at the network layer.
- A frame is a unit of data transmitted at the data-link layer.
- A segment is generally the transport-layer data unit used by TCP.
- A datagram commonly refers to a UDP transport-layer unit or an IP packet.
- Bandwidth is the maximum data-transfer capacity of a link.
- Bandwidth is usually measured in bits per second, such as Mbps or Gbps.
- Latency is the time delay between sending data and receiving the corresponding response.
- Throughput is the actual amount of data successfully transferred per unit of time.
- Packet loss occurs when transmitted packets fail to reach their destination.
- Jitter is the variation in packet-arrival time.
- Jitter is especially harmful to voice calls, video calls, and live streaming.
- Network congestion occurs when traffic exceeds the capacity of network links or devices.
- Quality of Service (QoS) manages and prioritizes traffic according to application requirements.
- LAN stands for Local Area Network.
- A LAN covers a small geographical area such as a home, office, building, or campus.
- WAN stands for Wide Area Network.
- A WAN covers large geographical areas and connects multiple LANs.
- MAN stands for Metropolitan Area Network and generally covers a city or metropolitan region.
- PAN stands for Personal Area Network and connects devices around an individual.
- The Internet is a global interconnection of networks.
- An intranet is a private network used within an organization.
- An extranet provides selected private-network resources to authorized external users.
- A protocol stack is a group of layered protocols that work together.
- The Internet primarily uses the TCP/IP protocol suite.

### Network Topologies

- Network topology describes the physical or logical arrangement of network devices and connections.
- In a bus topology, all devices share a common communication medium.
- Bus topology is simple and inexpensive for small networks.
- A major disadvantage of bus topology is that failure of the main cable can affect the entire network.
- In a star topology, all devices connect to a central hub or switch.
- Star topology makes it easy to add, remove, or troubleshoot individual devices.
- Failure of one end-device cable normally affects only that device in a star topology.
- Failure of the central switch or hub can affect the entire star network.
- In a ring topology, each device is connected to two neighboring devices.
- Data travels around the ring until it reaches the destination.
- Failure of one device or link may disrupt a traditional ring network.
- In a mesh topology, devices have multiple interconnections.
- A full mesh connects every device to every other device.
- A partial mesh connects only selected devices.
- Mesh topology provides high redundancy and fault tolerance.
- Its disadvantages include high cabling cost and configuration complexity.
- A tree topology combines hierarchical and star-like structures.
- A hybrid topology combines two or more different topologies.
- A point-to-point topology provides a direct connection between two devices.
- A wireless mesh topology allows nodes to forward data for other nodes.

### OSI Model

The OSI model contains seven layers. Remember the order from top to bottom:
Application, Presentation, Session, Transport, Network, Data Link, Physical

**A common mnemonic is**

**All People Seem To Need Data Processing**
- The OSI model is a conceptual seven-layer framework developed by ISO.
- The OSI model standardizes communication functions.
- The Physical layer is Layer 1.
- It transmits raw bits over a physical medium.
- It defines:
- Voltage levels.
- Connectors.
- Cables.
- Radio signals.
- Data rates.
- Modulation.
- The Data Link layer is Layer 2.
- It provides node-to-node delivery.
- Major Data Link responsibilities include:
- Framing.
- MAC addressing.
- Error detection.
- Media access control.
- Link-level flow control.
- The Data Link layer has two important sublayers:
- Logical Link Control, or LLC.
- Media Access Control, or MAC.
- The Network layer is Layer 3.
- It provides logical addressing and routing.
- Routers operate primarily at the Network layer.
- IP is a Network-layer protocol.
- The Transport layer is Layer 4.
- It provides end-to-end communication between processes.
- Major Transport-layer functions include:
- Segmentation.
- Reassembly.
- Reliability.
- Flow control.
- Error recovery.
- Multiplexing.
- Demultiplexing.
- TCP and UDP operate at the Transport layer.
- The Session layer is Layer 5.
- It establishes, manages, synchronizes, and terminates communication sessions.
- The Presentation layer is Layer 6.
- It handles:
- Data translation.
- Encryption and decryption.
- Compression and decompression.
- Character-set conversion.
- The Application layer is Layer 7.
- It provides network services directly to applications and users.
- Examples include HTTP, FTP, SMTP, DNS, and SNMP.
- Data is called a bit at the Physical layer.
- Data is called a frame at the Data Link layer.
- Data is called a packet at the Network layer.
- Data is called a segment for TCP at the Transport layer.`,
    quiz: [
      {
            "q": "Which device forwards packets between different networks?",
            "options": [
                  "DNS",
                  "64",
                  "Router",
                  "SSH"
            ],
            "answer": 2,
            "explanation": "Correct answer: Router."
      },
      {
            "q": "Which device forwards frames using MAC addresses?",
            "options": [
                  "AES",
                  "Switch",
                  "Failure of packets to reach their destination",
                  "To divide a network into smaller logical networks"
            ],
            "answer": 1,
            "explanation": "Correct answer: Switch."
      },
      {
            "q": "At which OSI layer does a hub operate?",
            "options": [
                  "SSH",
                  "Physical layer",
                  "OSPF",
                  "An encrypted tunnel over a public network"
            ],
            "answer": 1,
            "explanation": "Correct answer: Physical layer."
      },
      {
            "q": "At which OSI layer does a router operate?",
            "options": [
                  "Network layer",
                  "Switch",
                  "Error reporting and diagnostic functions such as ping",
                  "UDP, because of its low overhead and low latency"
            ],
            "answer": 0,
            "explanation": "Correct answer: Network layer."
      },
      {
            "q": "At which OSI layer does a switch operate?",
            "options": [
                  "OSPF",
                  "Data Link layer",
                  "Variation in packet-arrival time",
                  "UDP, because of its low overhead and low latency"
            ],
            "answer": 1,
            "explanation": "Correct answer: Data Link layer."
      }
],
    drill: [
      "Revise: Networking Fundamentals",
      "Revise: Network Topologies",
      "Revise: OSI Model",
      "Answer from memory: Which device forwards packets between different networks?",
      "Answer from memory: Which device forwards frames using MAC addresses?",
      "Answer from memory: At which OSI layer does a hub operate?"
],
  },
  {
    id: "cn-free-m2",
    number: 2,
    title: "Module 2 – TCP/IP Model · Networking Devices",
    emoji: "⚡",
    summary: "Covers TCP/IP Model, Networking Devices, IP Addressing.",
    content: `## Module 2 – TCP/IP Model

### TCP/IP Model

- The TCP/IP model generally has four layers:
- Link.
- Internet.
- Transport.
- Application.
- The TCP/IP Link layer combines OSI Physical and Data Link layers.
- The TCP/IP Internet layer corresponds mainly to the OSI Network layer.
- The TCP/IP Transport layer corresponds to the OSI Transport layer.
- TCP/IP Application layer combines the OSI Session, Presentation, and Application layers.
- The OSI model is more detailed and theoretical.
- The TCP/IP model is practical and used by the Internet.
- The OSI model was developed by ISO.
- TCP/IP developed from Internet and ARPANET technologies.
- The OSI model has seven layers; the TCP/IP model commonly has four layers.

### Networking Devices

- A hub operates at the Physical layer.
- A hub broadcasts incoming data to all connected ports.
- A hub does not intelligently examine MAC addresses.
- A switch operates primarily at the Data Link layer.
- A switch forwards frames using MAC addresses.
- A switch maintains a MAC address table.
- A switch normally creates a separate collision domain for each port.
- A router operates primarily at the Network layer.
- A router forwards packets between different networks.
- A router uses destination IP addresses and routing tables.
- A router can perform NAT and support network security functions.
- A bridge connects network segments at the Data Link layer.
- A bridge filters frames using MAC addresses.
- Switching is an advanced and faster form of bridging.
- A gateway connects networks using different protocols or architectures.
- A repeater regenerates or retransmits signals to extend network distance.
- An access point connects wireless devices to a wired network.
- A modem converts digital signals to analog signals and vice versa.
- A proxy server acts as an intermediary between clients and external servers.
- A load balancer distributes traffic among multiple servers.
- A firewall filters incoming and outgoing traffic according to security rules.
- A VPN concentrator manages multiple VPN connections.
- Network Attached Storage (NAS) provides file-based storage over a network.

### IP Addressing

- IPv4 addresses contain 32 bits.
- IPv4 addresses are written in dotted-decimal notation, such as 192.168.1.10.
- An IPv4 address contains a network portion and a host portion.
- Each IPv4 octet contains 8 bits.
- IPv4 provides 2322^{32}232 possible address combinations.
- Traditional IPv4 classes include A, B, C, D, and E.
- Class A addresses begin with a binary 0.
- Class B addresses begin with binary 10.
- Class C addresses begin with binary 110.
- Class D addresses are used for multicast.
- Class E addresses are reserved for experimental purposes.
- Classful addressing has largely been replaced by CIDR.
- Private IPv4 range 10.0.0.0/8 belongs to the traditional Class A private range.
- Private IPv4 range 172.16.0.0/12 belongs to the traditional Class B private range.
- Private IPv4 range 192.168.0.0/16 belongs to the traditional Class C private range.
- Private IP addresses are not directly routable on the public Internet.
- NAT allows private addresses to share one or more public IP addresses.
- IPv6 addresses contain 128 bits.
- IPv6 addresses are written in hexadecimal separated by colons.
- Example of IPv6 format:
2001:0db8:85a3::8a2e:0370:7334
- Leading zeroes in an IPv6 group may be omitted.
- One consecutive sequence of zero groups may be replaced with ::.
- :: may be used only once in an IPv6 address.
- IPv6 supports unicast, multicast, and anycast addressing.
- Unicast is one-to-one communication.
- Multicast is one-to-many communication for a selected group.
- Anycast delivers data to the nearest or best member of a group.
- IPv6 uses a much larger address space than IPv4.
- IPv6 supports more efficient address allocation.
- IPv6 provides improved support for autoconfiguration.
- IPv6 has a simplified base header compared with IPv4.
- A link-local IPv6 address is used for communication on the local link.
- A global unicast address is routable on the public Internet.
- A unique local address is used for private IPv6 networks.`,
    quiz: [
      {
            "q": "Which OSI layer is responsible for routing?",
            "options": [
                  "The maximum data-transfer capacity of a network link",
                  "Network layer",
                  "Error reporting and diagnostic functions such as ping",
                  "The first 24 bits are the network prefix"
            ],
            "answer": 1,
            "explanation": "Correct answer: Network layer."
      },
      {
            "q": "Which OSI layer provides end-to-end delivery?",
            "options": [
                  "An IP address to a MAC address",
                  "The time taken for data to travel between endpoints or for a response to return",
                  "Transport layer",
                  "UDP"
            ],
            "answer": 2,
            "explanation": "Correct answer: Transport layer."
      },
      {
            "q": "Which OSI layer handles encryption and data-format conversion?",
            "options": [
                  "SNMP",
                  "128 bits",
                  "To logically divide a physical LAN into separate broadcast domains",
                  "Presentation layer"
            ],
            "answer": 3,
            "explanation": "Correct answer: Presentation layer."
      },
      {
            "q": "Which protocol translates domain names to IP addresses?",
            "options": [
                  "IDS detects and alerts; IPS detects and actively blocks or prevents threats",
                  "32 bits",
                  "UDP, because of its low overhead and low latency",
                  "DNS"
            ],
            "answer": 3,
            "explanation": "Correct answer: DNS."
      },
      {
            "q": "Which protocol automatically assigns IP addresses?",
            "options": [
                  "DNS",
                  "DHCP",
                  "IDS detects and alerts; IPS detects and actively blocks or prevents threats",
                  "The time taken for data to travel between endpoints or for a response to return"
            ],
            "answer": 1,
            "explanation": "Correct answer: DHCP."
      }
],
    drill: [
      "Revise: TCP/IP Model",
      "Revise: Networking Devices",
      "Revise: IP Addressing",
      "Answer from memory: Which OSI layer is responsible for routing?",
      "Answer from memory: Which OSI layer provides end-to-end delivery?",
      "Answer from memory: Which OSI layer handles encryption and data-format conversion?"
],
  },
  {
    id: "cn-free-m3",
    number: 3,
    title: "Module 3 – Subnetting and CIDR · ARP and ICMP",
    emoji: "🧠",
    summary: "Covers Subnetting and CIDR, ARP and ICMP, Data Link Layer and Ethernet.",
    content: `## Module 3 – Subnetting and CIDR

### Subnetting and CIDR

- Subnetting divides a large network into smaller logical networks.
- Subnetting improves address utilization.
- Subnetting reduces broadcast-domain size.
- Subnetting can improve network security and management.
- A subnet mask identifies which bits represent the network and which represent hosts.
- CIDR notation uses a slash followed by the network-prefix length.
- 192.168.1.0/24 means that the first 24 bits represent the network portion.
- In an IPv4 /24 network, there are 8 host bits.
- The total number of addresses in a subnet with hhh host bits is:
2h2^h2h
- In traditional subnetting, usable host addresses are usually:
2h−22^h - 22h−2
- The two excluded addresses are generally:
- Network address.
- Broadcast address.
- A /26 subnet has 6 host bits.
- A /26 subnet contains:
26=642^6 = 6426=64
total addresses.
- Traditionally, a /26 subnet has 62 usable host addresses.
- Supernetting combines multiple smaller networks into a larger logical network.
- Supernetting is also called route aggregation or route summarization.
- CIDR reduces routing-table size.
- CIDR allows variable-length network prefixes.
- CIDR is more flexible than traditional class-based addressing.
- A broadcast domain is the set of devices that receive a broadcast frame.
- Routers separate broadcast domains.
- VLANs also divide a physical LAN into separate broadcast domains.
- Devices in different VLANs cannot communicate by default.
- Inter-VLAN communication requires a router or Layer 3 switch.

### ARP and ICMP

- ARP stands for Address Resolution Protocol.
- ARP maps an IPv4 address to a MAC address on a local network.
- An ARP request is normally broadcast.
- An ARP reply is normally sent by the device owning the requested IP address.
- The resolved IP-to-MAC mapping is stored in the ARP cache.
- ARP works within the local network segment.
- If the destination is outside the local network, the sender usually resolves the MAC address of the default gateway.
- ARP cache poisoning occurs when false ARP information is inserted into a device’s cache.
- ARP cache poisoning can enable traffic redirection or man-in-the-middle attacks.
- ICMP stands for Internet Control Message Protocol.
- ICMP reports network errors and operational information.
- The ping utility commonly uses ICMP Echo Request and Echo Reply messages.
- ICMP can report:
- Destination unreachable.
- Time exceeded.
- Echo request.
- Echo reply.
- traceroute or tracert helps identify the path taken by packets.
- ICMP is not a transport protocol like TCP or UDP.

### Data Link Layer and Ethernet

- The Data Link layer provides node-to-node delivery.
- Framing divides a bitstream into manageable frames.
- Ethernet is a widely used LAN technology.
- Ethernet is standardized mainly under IEEE 802.3.
- Ethernet frames contain source and destination MAC addresses.
- Ethernet frames also contain payload and error-checking information.
- Traditional shared Ethernet used CSMA/CD.
- CSMA/CD means Carrier Sense Multiple Access with Collision Detection.
- A device using CSMA/CD listens before transmitting.
- If a collision occurs, the device waits for a random backoff period before retransmitting.
- Modern switched Ethernet commonly operates in full-duplex mode.
- Full-duplex switched Ethernet avoids traditional collisions.
- A MAC address is typically 48 bits or 6 bytes.
- MAC addresses are commonly written as six hexadecimal pairs.
- The first part of a MAC address commonly identifies the vendor.
- The second part identifies the network interface.
- VLAN stands for Virtual Local Area Network.
- VLANs logically divide one physical LAN into multiple networks.
- VLANs improve:
- Segmentation.
- Security.
- Broadcast control.
- Network management.
- An access port generally carries traffic for one VLAN.
- A trunk port carries traffic for multiple VLANs.
- IEEE 802.1Q is a common VLAN-tagging standard.
- A VLAN tag identifies the VLAN associated with a frame.
- A switch learns MAC addresses by examining the source MAC address of incoming frames.
- If a switch does not know the destination MAC address, it may flood the frame within the relevant VLAN.`,
    quiz: [
      {
            "q": "What is the size of an IPv4 address?",
            "options": [
                  "32 bits",
                  "To divide a network into smaller logical networks",
                  "DNS",
                  "IDS detects and alerts; IPS detects and actively blocks or prevents threats"
            ],
            "answer": 0,
            "explanation": "Correct answer: 32 bits."
      },
      {
            "q": "What is the size of an IPv6 address?",
            "options": [
                  "15",
                  "128 bits",
                  "To divide a network into smaller logical networks",
                  "WEP"
            ],
            "answer": 1,
            "explanation": "Correct answer: 128 bits."
      },
      {
            "q": "What does ARP map?",
            "options": [
                  "An IP address to a MAC address",
                  "128 bits",
                  "Variation in packet-arrival time",
                  "IMAP"
            ],
            "answer": 0,
            "explanation": "Correct answer: An IP address to a MAC address."
      },
      {
            "q": "What does RARP traditionally map?",
            "options": [
                  "A MAC address to an IP address",
                  "To divide a network into smaller logical networks",
                  "Variation in packet-arrival time",
                  "WEP"
            ],
            "answer": 0,
            "explanation": "Correct answer: A MAC address to an IP address."
      },
      {
            "q": "Which protocol is connection-oriented?",
            "options": [
                  "WEP",
                  "TCP",
                  "IMAP",
                  "An encrypted tunnel over a public network"
            ],
            "answer": 1,
            "explanation": "Correct answer: TCP."
      }
],
    drill: [
      "Revise: Subnetting and CIDR",
      "Revise: ARP and ICMP",
      "Revise: Data Link Layer and Ethernet",
      "Answer from memory: What is the size of an IPv4 address?",
      "Answer from memory: What is the size of an IPv6 address?",
      "Answer from memory: What does ARP map?"
],
  },
  {
    id: "cn-free-m4",
    number: 4,
    title: "Module 4 – Network Layer and Routing · TCP and UDP",
    emoji: "🔧",
    summary: "Covers Network Layer and Routing, TCP and UDP.",
    content: `## Module 4 – Network Layer and Routing

### Network Layer and Routing

- The Network layer provides logical addressing and routing.
- Routing selects a path from source to destination.
- Packet forwarding sends a packet to the next hop based on a routing table.
- A routing table contains:
- Destination network.
- Next-hop address.
- Interface.
- Metric.
- Static routing is manually configured by an administrator.
- Static routing is simple and predictable but does not automatically adapt to failures.
- Dynamic routing uses routing protocols to exchange network information.
- Dynamic routing can adapt to changes in network topology.
- Distance-vector routing uses distance and direction to determine routes.
- Distance-vector routers exchange routing information with neighbors.
- RIP is an example of distance-vector routing.
- RIP uses hop count as its routing metric.
- RIP supports a maximum usable distance of 15 hops.
- A metric of 16 hops represents an unreachable network in RIP.
- RIP normally sends periodic routing updates.
- The count-to-infinity problem occurs when incorrect routing information takes a long time to converge.
- Split horizon prevents a router from advertising a route back through the interface from which it learned the route.
- Poison reverse advertises an unreachable route with an infinite metric.
- Link-state routing gives routers information about network topology.
- OSPF is an example of a link-state routing protocol.
- OSPF uses cost as its primary path-selection metric.
- OSPF uses the shortest-path algorithm.
- OSPF divides networks into areas for scalability.
- Area 0 is the OSPF backbone area.
- OSPF uses Link-State Advertisements, or LSAs.
- BGP stands for Border Gateway Protocol.
- BGP is a path-vector protocol.
- BGP exchanges routing information between autonomous systems.
- eBGP operates between different autonomous systems.
- iBGP operates within the same autonomous system.
- BGP supports policy-based routing.
- BGP is fundamental to Internet inter-domain routing.
- A default gateway is the router used to reach destinations outside the local network.

### TCP and UDP

- TCP is a connection-oriented Transport-layer protocol.
- TCP provides reliable and ordered delivery.
- TCP uses sequence numbers.
- TCP uses acknowledgments.
- TCP retransmits lost or corrupted data.
- TCP provides flow control.
- TCP provides congestion control.
- TCP supports full-duplex communication.
- TCP establishes a connection using a three-way handshake.
- The three TCP handshake messages are:
- SYN.
- SYN-ACK.
- ACK.
- TCP connection termination commonly uses FIN and ACK messages.
- TCP is suitable for:
- Web browsing.
- File transfer.
- Email.
- Remote login.
- Applications requiring reliable delivery.
- UDP is connectionless.
- UDP does not perform a connection-establishment handshake.
- UDP does not guarantee delivery.
- UDP does not guarantee packet ordering.
- UDP does not retransmit lost packets by itself.
- UDP has lower overhead than TCP.
- UDP supports broadcast and multicast.
- UDP is useful for:
- DNS.
- DHCP.
- VoIP.
- Online gaming.
- Live streaming.
- Real-time communication.
- A UDP header includes:
- Source port.
- Destination port.
- Length.
- Checksum.
- Flow control prevents a sender from overwhelming a receiver.
- TCP commonly uses a sliding-window mechanism for flow control.
- Congestion control prevents excessive traffic from overwhelming the network.
- TCP congestion control uses mechanisms such as slow start and congestion avoidance.
- Multiplexing combines data from several applications over a network connection.
- Demultiplexing delivers received data to the correct application using port numbers.
- A port number identifies a process or service on a host.`,
    quiz: [
      {
            "q": "Which protocol is connectionless?",
            "options": [
                  "UDP",
                  "A MAC address to an IP address",
                  "The first 24 bits are the network prefix",
                  "WEP"
            ],
            "answer": 0,
            "explanation": "Correct answer: UDP."
      },
      {
            "q": "Which protocol is better for real-time audio and video?",
            "options": [
                  "SNMP",
                  "DHCP",
                  "Failure of packets to reach their destination",
                  "UDP, because of its low overhead and low latency"
            ],
            "answer": 3,
            "explanation": "Correct answer: UDP, because of its low overhead and low latency."
      },
      {
            "q": "Which protocol guarantees ordered delivery?",
            "options": [
                  "SNMP",
                  "Network layer",
                  "TCP",
                  "SYN, SYN-ACK, and ACK"
            ],
            "answer": 2,
            "explanation": "Correct answer: TCP."
      },
      {
            "q": "What are the three steps of TCP connection establishment?",
            "options": [
                  "The first 24 bits are the network prefix",
                  "128 bits",
                  "SYN, SYN-ACK, and ACK",
                  "Error reporting and diagnostic functions such as ping"
            ],
            "answer": 2,
            "explanation": "Correct answer: SYN, SYN-ACK, and ACK."
      },
      {
            "q": "Which protocol is used for secure web browsing?",
            "options": [
                  "SSH",
                  "The maximum data-transfer capacity of a network link",
                  "HTTPS",
                  "Translating private IP addresses to public IP addresses and allowing address sharing"
            ],
            "answer": 2,
            "explanation": "Correct answer: HTTPS."
      }
],
    drill: [
      "Revise: Network Layer and Routing",
      "Revise: TCP and UDP",
      "Answer from memory: Which protocol is connectionless?",
      "Answer from memory: Which protocol is better for real-time audio and video?",
      "Answer from memory: Which protocol guarantees ordered delivery?"
],
  },
  {
    id: "cn-free-m5",
    number: 5,
    title: "Module 5 – Important Protocols and Ports · Wireless Networking",
    emoji: "🎯",
    summary: "Covers Important Protocols and Ports, Wireless Networking, Network Security.",
    content: `## Module 5 – Important Protocols and Ports

### Important Protocols and Ports

**Protocol**

**Port**

**Main Function**

**HTTP**
80

**Web communication**

**HTTPS**
443

**Secure web communication**

**FTP control**
21

**File Transfer Protocol control**

**FTP data**
20

**FTP data transfer**

**SSH**
22

**Secure remote login**

**Telnet**
23

**Insecure remote login**

**SMTP**
25

**Sending email**

**DNS**
53

**Domain-name resolution**

**DHCP server/client**
67/68

**Automatic IP configuration**

**POP3**
110

**Email retrieval**

**IMAP**
143

**Email synchronization/retrieval**

**SNMP**
161/162

**Network monitoring and management**

**RDP**
3389

**Remote desktop**

**DNS over conventional transport**
53

**Name resolution**
The booklet identifies these protocols and their common ports as important networking facts for interviews and MCQs.
- DNS translates domain names into IP addresses.
- DHCP automatically assigns IP addresses and network configuration.
- HTTP transfers web resources.
- HTTPS is HTTP protected using TLS.
- FTP transfers files between systems.
- SSH provides secure remote login and command execution.
- Telnet provides remote login but sends data without modern encryption.
- SMTP is mainly used for sending email.
- POP3 retrieves email, commonly downloading messages to the client.
- IMAP synchronizes email while keeping messages on the server.
- SNMP monitors and manages network devices.
- RDP provides remote desktop access.
- TLS protects communication through encryption and authentication.
- SSL is an older predecessor of TLS.

### Wireless Networking

- Wi-Fi is based on IEEE 802.11 standards.
- Wi-Fi networks use radio communication.
- IEEE 802.11b operates in the 2.4 GHz band and supports data rates up to approximately 11 Mbps.
- IEEE 802.11a operates in the 5 GHz band and supports data rates up to approximately 54 Mbps.
- IEEE 802.11g operates in the 2.4 GHz band and supports rates up to approximately 54 Mbps.
- IEEE 802.11n, also called Wi-Fi 4, supports 2.4 GHz and 5 GHz bands.
- Wi-Fi 4 uses MIMO technology.
- IEEE 802.11ac, also called Wi-Fi 5, operates primarily in the 5 GHz band.
- IEEE 802.11ac supports wider channels and beamforming.
- IEEE 802.11ax, also called Wi-Fi 6, improves performance in dense environments.
- Wi-Fi 6 uses technologies such as OFDMA and MU-MIMO.
- WEP is an outdated wireless-security protocol.
- WEP uses RC4 and has serious security weaknesses.
- WPA improved on WEP and introduced TKIP.
- WPA2 commonly uses AES and provides stronger security than WEP and WPA.
- Bluetooth is a short-range wireless technology operating around the 2.4 GHz band.
- Bluetooth is designed for low-power device communication.
- Bluetooth uses pairing to establish trusted communication.
- Zigbee is designed for low-power, low-data-rate applications.
- Zigbee is based on IEEE 802.15.4 for its lower layers.
- Zigbee supports mesh networking.
- Zigbee is commonly used in:
- Smart homes.
- Industrial automation.
- Sensor networks.
- Smart lighting.
- 5G provides high speed, low latency, and massive device connectivity.
- 5G supports network slicing.
- Network slicing creates logically isolated virtual networks over shared infrastructure.
- 5G use cases include:
- Enhanced mobile broadband.
- Massive IoT.
- Ultra-reliable low-latency communication.

### Network Security

- Network security protects networks, devices, and data from unauthorized access and attacks.
- Authentication verifies the identity of a user or device.
- Authorization determines what an authenticated entity is allowed to access.
- Confidentiality ensures that unauthorized users cannot read data.
- Integrity ensures that data is not improperly changed.
- Availability ensures that systems remain accessible when required.
- A firewall filters traffic according to predefined rules.
- A packet-filtering firewall examines addresses, ports, and protocols.
- A stateful firewall tracks active connection states.
- A proxy firewall operates as an intermediary between clients and servers.
- A next-generation firewall may provide application awareness and deep packet inspection.
- IDS stands for Intrusion Detection System.
- IDS detects suspicious behavior and generates alerts.
- IPS stands for Intrusion Prevention System.
- IPS detects and actively blocks or mitigates threats.
- NIDS/NIPS monitor network traffic.
- HIDS/HIPS monitor activity on individual hosts.
- A VPN creates an encrypted tunnel through a public network.
- VPNs provide confidentiality, authentication, and integrity.
- A remote-access VPN connects an individual user to a private network.
- A site-to-site VPN connects two or more private networks.
- IPsec secures IP communication through authentication and encryption.
- PKI manages digital certificates and public/private key pairs.
- A Certificate Authority issues and manages digital certificates.
- A digital certificate binds a public key to an identity.
- A private key must remain confidential.
- A public key may be distributed to others.
- A certificate may be revoked if its private key is compromised.
- DNS spoofing sends false DNS responses to redirect users.
- DNS cache poisoning inserts false DNS mappings into a resolver’s cache.
- A DDoS attack uses many systems to flood a target with traffic.
- Multi-factor authentication uses at least two different authentication factors.`,
    quiz: [
      {
            "q": "Which protocol is used for secure remote login?",
            "options": [
                  "To logically divide a physical LAN into separate broadcast domains",
                  "SSH",
                  "UDP, because of its low overhead and low latency",
                  "SMTP"
            ],
            "answer": 1,
            "explanation": "Correct answer: SSH."
      },
      {
            "q": "Which protocol is used to send email?",
            "options": [
                  "SMTP",
                  "Error reporting and diagnostic functions such as ping",
                  "IDS detects and alerts; IPS detects and actively blocks or prevents threats",
                  "The first 24 bits are the network prefix"
            ],
            "answer": 0,
            "explanation": "Correct answer: SMTP."
      },
      {
            "q": "Which protocol is commonly used to retrieve and synchronize email?",
            "options": [
                  "Network layer",
                  "IMAP",
                  "UDP",
                  "The time taken for data to travel between endpoints or for a response to return"
            ],
            "answer": 1,
            "explanation": "Correct answer: IMAP."
      },
      {
            "q": "Which protocol is used for network monitoring?",
            "options": [
                  "Variation in packet-arrival time",
                  "Translating private IP addresses to public IP addresses and allowing address sharing",
                  "OSPF",
                  "SNMP"
            ],
            "answer": 3,
            "explanation": "Correct answer: SNMP."
      },
      {
            "q": "Which routing protocol uses hop count?",
            "options": [
                  "TCP",
                  "RIP",
                  "32 bits",
                  "OSPF"
            ],
            "answer": 1,
            "explanation": "Correct answer: RIP."
      }
],
    drill: [
      "Revise: Important Protocols and Ports",
      "Revise: Wireless Networking",
      "Revise: Network Security",
      "Answer from memory: Which protocol is used for secure remote login?",
      "Answer from memory: Which protocol is used to send email?",
      "Answer from memory: Which protocol is commonly used to retrieve and synchronize email?"
],
  },
  {
    id: "cn-free-m6",
    number: 6,
    title: "Module 6 – Network Performance and Troubleshooting · Cloud, IoT, and Emerging Networking",
    emoji: "🚀",
    summary: "Covers Network Performance and Troubleshooting, Cloud, IoT, and Emerging Networking, Important Networking MCQs.",
    content: `## Module 6 – Network Performance and Troubleshooting

### Network Performance and Troubleshooting

- Network availability is the ability of a network to remain operational and accessible.
- High availability is achieved using redundancy, failover, monitoring, and maintenance.
- High bandwidth does not automatically mean low latency.
- A network may have high bandwidth but still feel slow because of high latency.
- Packet loss can result from congestion, faulty hardware, or transmission errors.
- High jitter produces irregular packet delivery.
- QoS can prioritize voice and video over ordinary file transfers.
- Traffic classification categorizes packets based on application, protocol, port, IP address, or service level.
- Traffic prioritization gives important traffic preferential treatment.
- Traffic shaping buffers and regulates outgoing traffic.
- Traffic policing enforces traffic limits and may drop or mark excess traffic.
- Queue management controls packet queues at network devices.
- Bandwidth reservation reserves capacity for critical services.
- ping checks reachability and measures round-trip time.
- traceroute identifies the route and intermediate hops to a destination.
- Wireshark captures and analyzes network packets.
- Isolation testing separates components to locate the source of a fault.
- A systematic troubleshooting process includes:
- Identify symptoms.
- Gather information.
- Isolate the problem.
- Diagnose the cause.
- Implement a solution.
- Verify the resolution.
- ipconfig or ifconfig can display network-interface configuration.
- nslookup or dig can test DNS resolution.
- A timeout may indicate packet loss, filtering, routing failure, or an unavailable service.
- A DNS problem may allow access by IP address but not by domain name.
- A default-gateway problem may allow local communication but prevent external communication.

### Cloud, IoT, and Emerging Networking

- Cloud computing provides computing resources over a network on demand.
- Cloud services commonly include:
- Infrastructure as a Service.
- Platform as a Service.
- Software as a Service.
- Edge computing processes data closer to its source.
- Edge computing reduces latency and bandwidth usage.
- Edge computing is useful for:
- Industrial monitoring.
- Autonomous vehicles.
- Smart cities.
- Remote healthcare.
- Real-time control.
- IoT connects physical objects with sensors, software, and network connectivity.
- IoT devices commonly have limited CPU, memory, power, and security resources.
- IoT security challenges include:
- Weak passwords.
- Insecure firmware.
- Lack of updates.
- Data privacy risks.
- Supply-chain attacks.
- Interoperability problems.
- NFV virtualizes network functions such as firewalls, routers, and load balancers.
- A Virtual Network Function (VNF) is a software implementation of a network function.
- NFVI supplies the infrastructure needed to run VNFs.
- SD-WAN uses software-based control to manage wide-area network traffic.
- SD-WAN can select paths dynamically based on performance and application requirements.
- SD-WAN supports centralized management and application-aware routing.
- SD-WAN may reduce dependence on expensive dedicated WAN links.
- Blockchain is a distributed ledger technology.
- In networking, blockchain may support tamper-resistant records, identity, and decentralized trust.

### Important Networking MCQs

Q1. Which device forwards packets between different networks?
Answer: Router.

Q2. Which device forwards frames using MAC addresses?
Answer: Switch.

Q3. At which OSI layer does a hub operate?
Answer: Physical layer.

Q4. At which OSI layer does a router operate?
Answer: Network layer.

Q5. At which OSI layer does a switch operate?
Answer: Data Link layer.

Q6. Which OSI layer is responsible for routing?
Answer: Network layer.

Q7. Which OSI layer provides end-to-end delivery?
Answer: Transport layer.

Q8. Which OSI layer handles encryption and data-format conversion?
Answer: Presentation layer.

Q9. Which protocol translates domain names to IP addresses?
Answer: DNS.

Q10. Which protocol automatically assigns IP addresses?
Answer: DHCP.

Q11. What is the size of an IPv4 address?
Answer: 32 bits.

Q12. What is the size of an IPv6 address?
Answer: 128 bits.

Q13. What does ARP map?
Answer: An IP address to a MAC address.

Q14. What does RARP traditionally map?
Answer: A MAC address to an IP address.

Q15. Which protocol is connection-oriented?
Answer: TCP.

Q16. Which protocol is connectionless?
Answer: UDP.

Q17. Which protocol is better for real-time audio and video?
Answer: UDP, because of its low overhead and low latency.

Q18. Which protocol guarantees ordered delivery?
Answer: TCP.

Q19. What are the three steps of TCP connection establishment?
Answer: SYN, SYN-ACK, and ACK.

Q20. Which protocol is used for secure web browsing?
Answer: HTTPS.

Q21. Which protocol is used for secure remote login?
Answer: SSH.

Q22. Which protocol is used to send email?
Answer: SMTP.

Q23. Which protocol is commonly used to retrieve and synchronize email?
Answer: IMAP.

Q24. Which protocol is used for network monitoring?
Answer: SNMP.

Q25. Which routing protocol uses hop count?
Answer: RIP.

Q26. What is the maximum usable hop count in RIP?
Answer: 15.

Q27. Which routing protocol uses link-state routing?
Answer: OSPF.

Q28. Which protocol is used for routing between autonomous systems?
Answer: BGP.

Q29. What is the purpose of subnetting?
Answer: To divide a network into smaller logical networks.

Q30. What does /24 represent in CIDR notation?
Answer: The first 24 bits are the network prefix.

Q31. How many total addresses are in a /26 IPv4 subnet?
Answer: 64.

Q32. What is the purpose of a VLAN?
Answer: To logically divide a physical LAN into separate broadcast domains.

Q33. Which device is needed for communication between VLANs?
Answer: A router or Layer 3 switch.

Q34. What does ICMP support?
Answer: Error reporting and diagnostic functions such as ping.

Q35. Which command tests reachability?
Answer: ping.

Q36. Which command displays the path taken by packets?
Answer: traceroute or tracert.

Q37. Which wireless security protocol is considered obsolete and insecure?
Answer: WEP.

Q38. Which encryption algorithm is commonly associated with WPA2?
Answer: AES.

Q39. What is a VPN?
Answer: An encrypted tunnel over a public network.

Q40. What is the difference between IDS and IPS?
Answer: IDS detects and alerts; IPS detects and actively blocks or prevents threats.

Q41. What is bandwidth?
Answer: The maximum data-transfer capacity of a network link.

Q42. What is latency?
Answer: The time taken for data to travel between endpoints or for a response to return.

Q43. What is jitter?
Answer: Variation in packet-arrival time.

Q44. What is packet loss?
Answer: Failure of packets to reach their destination.

Q45. Which protocol uses port 443?
Answer: HTTPS.

Q46. Which protocol uses port 22?
Answer: SSH.

Q47. Which protocol uses port 53?
Answer: DNS.

Q48. Which protocol uses ports 67 and 68?
Answer: DHCP.

Q49. What is NAT used for?
Answer: Translating private IP addresses to public IP addresses and allowing address sharing.

Q50. What is the purpose of a default gateway?
Answer: To forward traffic from the local network to other networks.`,
    quiz: [
      {
            "q": "What is the maximum usable hop count in RIP?",
            "options": [
                  "Presentation layer",
                  "15",
                  "Data Link layer",
                  "BGP"
            ],
            "answer": 1,
            "explanation": "Correct answer: 15."
      },
      {
            "q": "Which routing protocol uses link-state routing?",
            "options": [
                  "OSPF",
                  "SSH",
                  "Data Link layer",
                  "UDP, because of its low overhead and low latency"
            ],
            "answer": 0,
            "explanation": "Correct answer: OSPF."
      },
      {
            "q": "Which protocol is used for routing between autonomous systems?",
            "options": [
                  "SSH",
                  "BGP",
                  "WEP",
                  "ping"
            ],
            "answer": 1,
            "explanation": "Correct answer: BGP."
      },
      {
            "q": "What is the purpose of subnetting?",
            "options": [
                  "WEP",
                  "To divide a network into smaller logical networks",
                  "Failure of packets to reach their destination",
                  "Presentation layer"
            ],
            "answer": 1,
            "explanation": "Correct answer: To divide a network into smaller logical networks."
      },
      {
            "q": "What does /24 represent in CIDR notation?",
            "options": [
                  "15",
                  "64",
                  "The first 24 bits are the network prefix",
                  "UDP"
            ],
            "answer": 2,
            "explanation": "Correct answer: The first 24 bits are the network prefix."
      }
],
    drill: [
      "Revise: Network Performance and Troubleshooting",
      "Revise: Cloud, IoT, and Emerging Networking",
      "Revise: Important Networking MCQs",
      "Answer from memory: What is the maximum usable hop count in RIP?",
      "Answer from memory: Which routing protocol uses link-state routing?",
      "Answer from memory: Which protocol is used for routing between autonomous systems?"
],
  },
  {
    id: "cn-free-m7",
    number: 7,
    title: "Module 7 – Tricky Networking Concepts · Final Computer Networks Revision Priority",
    emoji: "📈",
    summary: "Covers Tricky Networking Concepts, Final Computer Networks Revision Priority.",
    content: `## Module 7 – Tricky Networking Concepts

### Tricky Networking Concepts

Trick 1: MAC Address vs IP Address
A MAC address is generally used for local, Data Link-layer delivery. An IP address is used for logical addressing and routing across networks.

Trick 2: Switch vs Router
A switch forwards frames within a LAN using MAC addresses. A router forwards packets between networks using IP addresses.

Trick 3: Hub vs Switch
A hub sends data to every port. A switch normally sends a frame only to the port associated with the destination MAC address.

Trick 4: TCP vs UDP
TCP is reliable and ordered but has more overhead. UDP is faster and lightweight but does not guarantee delivery or order.

Trick 5: Bandwidth vs Throughput
Bandwidth is the theoretical maximum capacity. Throughput is the actual successful transfer rate.

Trick 6: Latency vs Jitter
Latency is the delay. Jitter is the variation in delay.

Trick 7: ARP Scope
ARP resolves IP-to-MAC mappings only within the local network. It is not used to find the MAC address of a remote Internet server.

Trick 8: DNS vs DHCP
DNS resolves names to IP addresses. DHCP assigns IP addresses and other network configuration values.

Trick 9: Subnetting vs Supernetting
Subnetting divides one large network into smaller networks. Supernetting combines multiple smaller networks into a larger summarized route.

Trick 10: IDS vs IPS
IDS is generally passive and raises alerts. IPS is placed inline and can block traffic.

Trick 11: HTTPS Encryption
HTTPS protects the communication channel using TLS. It does not mean that every website or downloaded file is automatically trustworthy.

Trick 12: VLAN and Broadcast Domains
Each VLAN forms a separate broadcast domain. A switch alone does not forward broadcasts between VLANs.

Trick 13: TCP Flow Control vs Congestion Control
Flow control protects the receiver from being overwhelmed. Congestion control protects the network from excessive traffic.

Trick 14: Public vs Private IP
Private IP addresses are used inside local networks and generally require NAT for direct Internet access. Public IP addresses are globally routable.

Trick 15: IPv6 Zero Compression
In IPv6, :: can replace one consecutive sequence of zero groups, but it can appear only once in an address.

### Final Computer Networks Revision Priority

For the Virtusa MCQ paper, revise these topics first:
- OSI seven layers and their functions.
- TCP/IP four-layer model.
- Hub, switch, router, bridge, gateway, modem, and firewall.
- TCP versus UDP.
- TCP three-way handshake.
- Common protocols and port numbers.
- IPv4 versus IPv6.
- Private IP ranges.
- Subnetting, CIDR, and host-count calculations.
- ARP and ICMP.
- Ethernet, MAC addresses, switching, and VLANs.
- RIP, OSPF, and BGP.
- DNS, DHCP, HTTP, HTTPS, FTP, SSH, SMTP, POP3, and IMAP.
- Wi-Fi standards and wireless security.
- Firewall, IDS, IPS, VPN, TLS, and PKI.
- Bandwidth, latency, throughput, packet loss, and jitter.
- Ping, traceroute, and network troubleshooting.
- Cloud networking, IoT, 5G, NFV, SD-WAN, and edge computing.`,
    quiz: [
      {
            "q": "How many total addresses are in a /26 IPv4 subnet?",
            "options": [
                  "SSH",
                  "A router or Layer 3 switch",
                  "64",
                  "ping"
            ],
            "answer": 2,
            "explanation": "Correct answer: 64."
      },
      {
            "q": "What is the purpose of a VLAN?",
            "options": [
                  "To logically divide a physical LAN into separate broadcast domains",
                  "UDP, because of its low overhead and low latency",
                  "DNS",
                  "A MAC address to an IP address"
            ],
            "answer": 0,
            "explanation": "Correct answer: To logically divide a physical LAN into separate broadcast domains."
      },
      {
            "q": "Which device is needed for communication between VLANs?",
            "options": [
                  "Presentation layer",
                  "HTTPS",
                  "To forward traffic from the local network to other networks",
                  "A router or Layer 3 switch"
            ],
            "answer": 3,
            "explanation": "Correct answer: A router or Layer 3 switch."
      },
      {
            "q": "What does ICMP support?",
            "options": [
                  "Error reporting and diagnostic functions such as ping",
                  "AES",
                  "Switch",
                  "Router"
            ],
            "answer": 0,
            "explanation": "Correct answer: Error reporting and diagnostic functions such as ping."
      },
      {
            "q": "Which command tests reachability?",
            "options": [
                  "ping",
                  "A MAC address to an IP address",
                  "OSPF",
                  "To logically divide a physical LAN into separate broadcast domains"
            ],
            "answer": 0,
            "explanation": "Correct answer: ping."
      }
],
    drill: [
      "Revise: Tricky Networking Concepts",
      "Revise: Final Computer Networks Revision Priority",
      "Answer from memory: How many total addresses are in a /26 IPv4 subnet?",
      "Answer from memory: What is the purpose of a VLAN?",
      "Answer from memory: Which device is needed for communication between VLANs?"
],
  },
];
