const WIDTH = 1388;
const HEIGHT = 615;
const ROOM_SIZE = 72;
const ICON_SIZE = 72;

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
  if (roomSecrets.some(y => y == "GoldKey") && roomSecrets.some(y => y == "SilverKey"))
  {
    roomImage = goldSilverKeyRoom;
  }
  if (roomSecrets.some(y => y == "GoldDoor") && roomSecrets.some(y => y == "SilverDoor"))
  {
    roomImage = goldSilverDoorRoom;
  }
  
  return { roomImage: roomImage, roomInfo: roomInfo, roomSecrets: roomSecrets };
}

async function getCanvas(labIndex, key) {
  await waitFor(() => is_loaded);
  
  var rooms = generate(key, labIndex);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(labBackground, 0, 0, WIDTH, HEIGHT);
  let lab_text = "UBER LAB";
  switch(labIndex) {
    case 1:
      lab_text = "NORMAL LAB";
      break;
    case 2:
      lab_text = "CRUEL LAB";
      break;
    case 3:
      lab_text = "MERCILESS LAB";
      break;
  }
  ctx.font = "small-caps bold 48px sans-serif"; // font size and family
  ctx.fillStyle = "white";                      // fill color
  ctx.textAlign = "center";                     // horizontal alignment
  ctx.textBaseline = "middle";                  // vertical alignment
  ctx.fillText(lab_text, WIDTH / 2, 50);        // filled text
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
      if (connection == -1) continue;
      if (!previousRooms.includes(connection)) {
        let connectionX = xOffset + (rooms[connection].x * 103);
        let connectionY = yOffset + (rooms[connection].y * 128);
        if (room.slot < rooms[connection].slot)
        {
          connectionX += 103 * 4;
        }
        // draw line
        if (room.secrets.some(_secret => _secret.id == "SecretPassage")
          && rooms[connection].secrets.some(_secret => _secret.id == "SecretPassage"))
        {
          // are there two connections between the rooms?
          if (room.links.filter(x => x == connection).length > 1)
          {
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#A9A9A9', 5);
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#FAFAD2', 1);
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], "Blue", 6, [25, 15]);
          }
          else
          {
            drawLine(ctx, [roomX, roomY], [connectionX, connectionY], "Blue", 6, [25, 15]);
          }
        }
        else
        {
          drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#A9A9A9', 5);
          drawLine(ctx, [roomX, roomY], [connectionX, connectionY], '#FAFAD2', 1);
        }
      }
    }
    ctx.drawImage(roomInfo.roomImage, roomX - ROOM_SIZE / 2, roomY - ROOM_SIZE / 2);
    if (room.izaro > 0)
    {
      xOffset += 103 * 4;
    } 
  }
  return canvas;
}
