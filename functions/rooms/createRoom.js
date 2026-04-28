const pool = require('../../config/db');

exports.handler = async (event) => {
  const {
    room_number,
    room_size,
    price_per_night,
    status,
    room_capacity,
    room_description
  } = JSON.parse(event.body);

  try {
    const lastRoom = await pool.query(
      'SELECT room_number FROM rooms ORDER BY room_number::int DESC LIMIT 1'
    );

    const last = lastRoom.rows[0]?.room_number || 0;
    const next = parseInt(last) + 1;

    const existing = await pool.query(
      'SELECT 1 FROM rooms WHERE room_number = $1',
      [room_number]
    );

    if (existing.rows.length > 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'Room number already exists',
          last_room_number: last,
          next_room_number: next.toString()
        }),
      };
    }

    const result = await pool.query(
      `INSERT INTO rooms (room_number, room_size, price_per_night, status, room_capacity, room_description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [room_number, room_size, price_per_night, status, room_capacity, room_description]
    );

    return {
      statusCode: 201,
      body: JSON.stringify(result.rows[0]),
    };

  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err.message }),
    };
  }
};