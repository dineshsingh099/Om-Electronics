export const company = {
  name: 'Shree Om Engineering Works',
  workshop: 'Shree Om Engineering Workshop',
  phone: '8079078073',
  phones: ['8079078073', '9680249677', '8005619328'],
  address: 'Thikrana, Sendra Road, Beawar, Rajasthan 305901, India',
  wa: 'https://wa.me/918079078073',
  map: 'https://maps.google.com/maps?cid=18188541255641311564'
}
const p = (slug, name, type, image, short, uses, features) => ({ slug, name, type, image: `/images/${image}`, short, uses, features })
export const products = [
  p('ball-mills', '30/80 Ball Mill', 'Machines', 'ball-mill.jpg', '30/80 ball mill, as listed on our signboard.', ['Grinding material'], ['30/80 size']),
  p('jaw-crusher', 'Jaw Crusher', 'Machines', 'crusher.jpg', 'Jaw crusher for breaking large stone into smaller pieces.', ['Stone crushing'], ['Ask us about available options']),
  p('silos', 'Silo', 'Storage and handling', 'silo.jpg', 'Silo for storing bulk material.', ['Bulk material storage'], ['Ask us about size and design']),
  p('conveyor-belts', 'Conveyor Belt', 'Storage and handling', 'conveyor.jpg', 'Conveyor belt for moving material.', ['Material movement'], ['Ask us about length and layout']),
  p('tin-shed', 'Tin Shed', 'Fabrication', 'tin-shed.svg', 'Tin shed work.', ['Workshops and storage areas'], ['Ask us about size and site']),
  p('welding-work', 'Welding Work', 'Fabrication', 'welding.jpg', 'All types of welding work.', ['Repair and fabrication jobs'], ['All types of welding'])
]
