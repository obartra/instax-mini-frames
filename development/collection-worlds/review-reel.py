"""Scan the 384 × 708 portrait comparison reel, including all slow replays.

Run with Python, NumPy and ffmpeg. The optional second argument is a
comma-separated sequence of route:motionFrames pairs in playback order.
This checks gross losses of information. Review the worst frames visually.
"""
import subprocess
import sys
import numpy as np


def scan(movie, spec):
    frame_bytes = 128 * 216 * 3
    cmd = ['ffmpeg', '-v', 'error', '-xerror', '-i', movie,
           '-vf', 'crop=384:654:0:54,scale=128:216', '-f', 'rawvideo',
           '-pix_fmt', 'rgb24', '-']
    count = 0
    flags = []
    with subprocess.Popen(cmd, stdout=subprocess.PIPE) as decoder:
        for part in spec.split(','):
            name, size = part.split(':')
            size = int(size)
            # Eight lead frames, four tail frames, then a half-speed replay.
            length = size + 12
            measurements = []
            for index in range(length * 3):
                data = decoder.stdout.read(frame_bytes)
                if len(data) != frame_bytes:
                    raise ValueError(f'Incomplete frame {count}')
                rgb = np.frombuffer(data, np.uint8).reshape(216, 128, 3).astype('f')
                gray = rgb.mean(2)
                edge = np.maximum(abs(np.diff(gray, axis=1))[:-1],
                                  abs(np.diff(gray, axis=0))[:, :-1])
                blue = (rgb[:, :, 2] - rgb[:, :, 0] > 30).mean()
                delta = abs(gray - previous).mean() if index else 0
                previous = gray
                measurements.append((gray.std(), np.percentile(edge, 99.5), blue, delta))
                count += 1
            values = np.array(measurements)
            motion = values[9:8+size, 3]
            print(name, 'minimum contrast and edge', values[:, :2].min(0).round(1),
                  'at', values[:, :2].argmin(0), 'maximum blue fraction',
                  round(values[:, 2].max(), 3), 'at', values[:, 2].argmax(),
                  'largest motion change at', motion.argmax()+1,
                  'inspect small movements at', np.flatnonzero(motion < .23)+1)
            if (values[:, 0].min() < 12 or values[:, 1].min() < 10
                    or values[:, 2].max() > .95):
                flags.append(name)
        if decoder.stdout.read() or decoder.wait():
            raise ValueError('Unexpected reel duration or decode error')
    print(count, 'decoded frames')
    if flags:
        raise ValueError(f'Inspect lost detail on {flags}')


if __name__ == '__main__':
    scan(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else
         'sk:115,rk:115,sks:95,rs:95,rkr:66,sr:66')
