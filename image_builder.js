const WIDTH = 1388;
const HEIGHT = 615;
const ROOM_SIZE = 72;
const ICON_SIZE = 48;

// load all of the images
var labBackground = new Image();
var bossRoom = new Image();
var emptyRoom = new Image();
var goldDoorRoom = new Image();
var goldKeyRoom = new Image();
var goldSilverDoorRoom = new Image();
var goldSilverKeyRoom = new Image();
var silverDoorRoom = new Image();
var silverKeyRoom = new Image();
var trinketRoom = new Image();
var argusIcon = new Image();
var darkShrineIcon = new Image();
var escortIcon = new Image();
var gauntletIcon = new Image();
var puzzleIcon = new Image();
let loaded_images = 0
let is_loaded = false;
function loadImage() {
  if (++loaded_images < 15) return;
  is_loaded = true;
};
labBackground.onload = loadImage;
bossRoom.onload = loadImage;
emptyRoom.onload = loadImage;
goldDoorRoom.onload = loadImage;
goldKeyRoom.onload = loadImage;
goldSilverDoorRoom.onload = loadImage;
goldSilverKeyRoom.onload = loadImage;
silverDoorRoom.onload = loadImage;
silverKeyRoom.onload = loadImage;
trinketRoom.onload = loadImage;
argusIcon.onload = loadImage;
darkShrineIcon.onload = loadImage;
escortIcon.onload = loadImage;
gauntletIcon.onload = loadImage;
puzzleIcon.onload = loadImage;

labBackground.src = 'textures/lab_background.png';
bossRoom.src = 'textures/boss.png';
emptyRoom.src = 'textures/empty.png';
goldDoorRoom.src = 'textures/gold_door.png';
goldKeyRoom.src = 'textures/gold_key.png';
goldSilverDoorRoom.src = 'textures/gold_silver_door.png';
goldSilverKeyRoom.src = 'textures/gold_silver_key.png';
silverDoorRoom.src = 'textures/silver_door.png';
silverKeyRoom.src = 'textures/silver_key.png';
trinketRoom.src = 'textures/trinket.png';
argusIcon.src = 'textures/argus.png';
darkShrineIcon.src = 'textures/darkshrine.png';
escortIcon.src = 'textures/escort.png';
gauntletIcon.src = 'textures/gauntlet.png';
puzzleIcon.src = 'textures/puzzle.png';

async function waitFor(cond) {
  while (!cond()) await new Promise(r => setTimeout(r, 100));
}

function drawLine(ctx, begin, end, stroke = 'white', width = 1, lineDash = null) {
  if (lineDash === null) {
    ctx.setLineDash([]);
  } else {
    ctx.setLineDash(lineDash);
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(...begin);
  ctx.lineTo(...end);
  ctx.stroke();
}

function drawCircle(ctx, x, y, size, stroke = 'white', fill = true) {
  ctx.beginPath();
  ctx.arc(x, y, size, 0, 2 * Math.PI);
  if (fill === true) {
    ctx.fillStyle = stroke;
    ctx.fill();
  } else {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

function getRoomInfo(room) {
  var roomImage = emptyRoom;
  var roomSecrets = [];
  var roomInfo = [];
  for (var secret of room.secrets) {
    roomSecrets.push(secret.id);
  }
  if (room.izaro > 0) {
    roomInfo.push('Boss');
    roomImage = bossRoom;
  }
  if (roomSecrets.some(x => x && x.startsWith("Trinket")))
  {
    roomInfo.push("Trinket");
    roomImage = trinketRoom;
  }
  
  if (roomSecrets.some(x => x && x.startsWith("SilverKey")))
  {
    roomInfo.push("Silver Key");
    roomImage = silverKeyRoom;
  }
  if (roomSecrets.some(x => x && x.startsWith("SilverDoor")))
  {
    roomInfo.push("Silver Door");
    roomImage = silverDoorRoom;
  }
  if (roomSecrets.some(x => x && x.startsWith("GoldKey")))
  {
    roomInfo.push("Gold Key");
    roomImage = goldKeyRoom;
  }
  if (roomSecrets.some(x => x && x.startsWith("GoldDoor")))
  {
    roomInfo.push("Gold Door");
    roomImage = goldDoorRoom;
  }
  if (roomSecrets.some(y => y === "GoldKey") && roomSecrets.some(y => y === "SilverKey"))
  {
    roomImage = goldSilverKeyRoom;
  }
  if (roomSecrets.some(y => y === "GoldDoor") && roomSecrets.some(y => y === "SilverDoor"))
  {
    roomImage = goldSilverDoorRoom;
  }
  
  return { roomImage: roomImage, roomInfo: roomInfo, roomSecrets: roomSecrets };
}

function getAddText(labSecret)
{
  if (labSecret.startsWith("Portals"))
  {
    return ["Portals", "Do not kill"];
  }
  else if (labSecret.startsWith("ChronoStatues"))
  {
    return ["Idols", "Allow all to Activate"];
  }
  else if (labSecret.startsWith("Elemental"))
  {
    return ["Essences", "Do not kill"];
  }
  else if (labSecret.startsWith("PowerPylons"))
  {
    return ["Fonts", "Do not kill"];
  }
  else if (labSecret.startsWith("Gargoyles"))
  {
    return ["Gargoyles", "Do not kill"];
  }
  else if (labSecret.startsWith("Lieutenants"))
  {
    return ["Lieutenants", "Do not kill"];
  }
  else if (labSecret.startsWith("ChargeDisruptors"))
  {
    return ["Charge Disruptors", "Wait for 10 Charges"];
  }
  else if (labSecret.startsWith("ToggleStatues"))
  {
    return ["Conduits", "Do not click"];
  }
  return ["", ""];
}

function drawString(ctx, _text, size, clr, x, y, hAlign='center', vAlign='middle') {
  ctx.font = `bold ${size}px Arial, sans-serif`;  // font size and family
  ctx.fillStyle = clr;                            // fill color
  ctx.textAlign = hAlign;                         // horizontal alignment
  ctx.textBaseline = vAlign;                      // vertical alignment
  ctx.fillText(_text, x, y);                      // filled text
}

function getPointFromOrigin(degrees, radius) {
  var radians = degrees * (Math.PI / 180.0);
  var x = (radius * Math.cos(radians));
  var y = (radius * Math.sin(radians));
  y *= -1;  // invert the y axis
  return [x, y];
}


async function getCanvas(labIndex, key) {
  await waitFor(() => is_loaded);
  
  var rooms = generate(key, labIndex);
  // console.log(rooms);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(labBackground, 0, 0, WIDTH, HEIGHT);
  let labText = "UBER LAB";
  switch(labIndex) {
    case 1:
      labText = "NORMAL LAB";
      break;
    case 2:
      labText = "CRUEL LAB";
      break;
    case 3:
      labText = "MERCILESS LAB";
      break;
  }
  drawString(ctx, labText, 35, 'white', WIDTH / 2, 35);
  const weapon = ['Two-handed mace', 'Sword and shield', 'Two swords'][tinyPick(labIndex * 0x13d + key, 3)];
  drawString(ctx, weapon, 20, 'white', WIDTH / 2, 65);
  let previousRooms = [];
  // x: 0 = 129
  // x 0.5 = 51.5
  // x: 1 = 232
  let xOffset = 126;
  // y: 0 = 182
  // y 0.5 = 64
  // y1 = 310
  let yOffset = 186;
  let allRoomInfo = [];
  // iterate through each rooms
  for (var room of rooms) {
		previousRooms.push(room.index);
    let roomInfo = getRoomInfo(room);
    // get room position
    let roomX = xOffset + (room.x * 103);
    let roomY = yOffset + (room.y * 128);
		for (var connection of room.links)
		{
      if (connection === -1) continue;
      if (!previousRooms.includes(connection)) {
        let connectionX = xOffset + (rooms[connection].x * 103);
        let connectionY = yOffset + (rooms[connection].y * 128);
        if (room.slot < rooms[connection].slot)
        {
          connectionX += 103 * 4;
        }
        // draw line
        if (room.secrets.some(_secret => _secret.id === "SecretPassage")
          && rooms[connection].secrets.some(_secret => _secret.id === "SecretPassage"))
        {
          // are there two connections between the rooms?
          if (room.links.filter(x => x === connection).length > 1)
          {
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#A9A9A9', 5);
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#FAFAD2', 1.0);
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], "Blue", 6, [15, 10]);
          }
          else
          {
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], "Blue", 6, [25, 15]);
          }
        }
        else
        {
          drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#A9A9A9', 5);
          drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#FAFAD2', 1.0);
        }
      }
    }
    ctx.drawImage(roomInfo.roomImage, roomX - ROOM_SIZE / 2, roomY - ROOM_SIZE / 2);
    // check lab room for secrets
    if (roomInfo.roomSecrets.some(_secret => _secret === "Argus"))
    {
      roomInfo.roomInfo.push("Argus");
      // draw Argus image over room image
      ctx.drawImage(argusIcon, roomX - ROOM_SIZE / 2, roomY - ROOM_SIZE / 2);
    }
    // stagger if 2 secrets, center if not
    const bubbleSecrets = ['Hidden', 'Puzzle', 'Gauntlet', 'Payload'];
    const secretCount = room.secrets.filter(x => bubbleSecrets.includes(x.id)).length;
    let secretX = roomX - (secretCount * 12);
    for (var _secret of roomInfo.roomSecrets)
    {
      switch (_secret)
      {
        case 'Hidden':
          roomInfo.roomInfo.push('Darkshrine');
          ctx.drawImage(darkShrineIcon, secretX, roomY + ROOM_SIZE / 2, ICON_SIZE / 2, ICON_SIZE / 2);
          secretX += 24;
          break;
        case 'Puzzle':
          roomInfo.roomInfo.push('Puzzle');
          ctx.drawImage(puzzleIcon, secretX, roomY + ROOM_SIZE / 2, ICON_SIZE / 2, ICON_SIZE / 2);
          secretX += 24;
          break;
        case "Gauntlet":
          roomInfo.roomInfo.push("Gauntlet");
          ctx.drawImage(gauntletIcon, secretX, roomY + ROOM_SIZE / 2, ICON_SIZE / 2, ICON_SIZE / 2);
          secretX += 24;
          break;
        case "Payload":
          roomInfo.roomInfo.push("Escort");
          ctx.drawImage(escortIcon, secretX, roomY + ROOM_SIZE / 2, ICON_SIZE / 2, ICON_SIZE / 2);
          secretX += 24;
          break;
      }
    }
    // move the xOffset to the next section
    if (room.izaro > 0)
    {
      xOffset += 103 * 4;
    } 
  }
  // Draw Izaro adds at top of the canvas
  const firstAddText = getAddText(rooms.at(-1).secrets[0].id);
  const secondAddText = getAddText(rooms.at(-1).secrets[1].id);
  drawString(ctx, firstAddText[0], 20, 'white', 365, 33);
  drawString(ctx, firstAddText[1], 16, 'white', 365, 65);
  drawString(ctx, secondAddText[0], 20, 'white', 1039, 33);
  drawString(ctx, secondAddText[1], 16, 'white', 1039, 65);

  // draw paths
  var roomOffset = 0;
  xOffset = 126;
  yOffset = 186;
  var shortestPathRooms = [];
  for (var room of rooms)
  {
    // skip connections for Izaro rooms
    if (room.izaro > 0) continue;
    if (room.place === 1) shortestPathRooms = [];
    var processedLinks = [];
    for (var idx = 0; idx < room.links.length; idx++)
    {
      // don't worry about backward connections and links we've already processed
      if (room.index > room.links[idx] || processedLinks.includes(room.links[idx])) continue;
      processedLinks.push(room.links[idx]);
      // get line start point
      var degrees = room.doors === null ? 0 : room.doors[idx];
      var startPoint = getPointFromOrigin(degrees, 36);
      // to get line end point we first need the connected room
      var connectedRoom = rooms[room.links[idx]];
      // but if the rooms are linked only by a secret passage, we don't want to draw a line
      if (room.secrets.some(_secret => _secret.id === "SecretPassage")
        && connectedRoom.secrets.some(_secret => _secret.id === "SecretPassage")) {
        if (room.links.filter(x => x === connectedRoom.index).length === 1) {
          continue;
        }
      }
      // now we need the index of the link to the current room
      var connLinkedIdx = connectedRoom.links.indexOf(room.index);
      var endPoint = [0, 0];
      // now we can get the connected room's door
      // and finally we can get the end point
      endPoint = connectedRoom.doors === null ? [0, 0] : getPointFromOrigin(connectedRoom.doors[connLinkedIdx], 36);
      var xOffsetTemp = xOffset + 103 * 4 * room.slot;
      var _start = [startPoint[0] + xOffsetTemp + (room.x * 103), startPoint[1] + yOffset + (room.y * 128)];
      var _end = [endPoint[0] + xOffsetTemp + (connectedRoom.x * 103), endPoint[1] + yOffset + (connectedRoom.y * 128)];

      var spIndex = shortestPaths.findIndex(_sp =>
        _sp.layoutId === room.section
        && (_sp.roomName === "*" || _sp.roomName === room.name)
        && _sp.roomIndex === room.place
        && _sp.doorIndex === idx
        && (shortestPathRooms.some(x => x === room.index) || room.place === 1));
      if (spIndex != -1) {
        // add linked room to shortest path rooms
        shortestPathRooms.push(room.links[idx]);
        drawLine(ctx, _start, _end, 'yellow', 3);
        drawCircle(ctx, _start[0], _start[1], 6, 'yellow');
        drawCircle(ctx, _end[0], _end[1], 6, 'yellow');
      } else {
        drawLine(ctx, _start, _end, '#097ec2', 3);
        drawCircle(ctx, _start[0], _start[1], 6, '#097ec2');
        drawCircle(ctx, _end[0], _end[1], 6, '#097ec2');
      }
      drawCircle(ctx, _start[0], _start[1], 6, 'black', false);
      drawCircle(ctx, _end[0], _end[1], 6, 'black', false);
    }
  }


  return canvas;
}
