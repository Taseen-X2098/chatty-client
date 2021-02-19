import echo from 'laravel-echo';

export default () => {
  const Pusher = require('pusher-js');

  Pusher.log = console.log;

  const Echo = new echo({
    broadcaster: 'pusher',
    key: 'a4cf29353abafa47517b',
    cluster: 'ap2',
    forceTLS: true
  });

  return Echo
}