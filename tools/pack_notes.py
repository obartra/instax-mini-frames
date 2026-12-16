#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""The README.txt that goes inside every download ZIP, written from one template."""
import textwrap

SITE = 'https://obartra.github.io/instax-mini-frames/'
COLLECTIONS = {'rococo': 'Rococo', 'kumiko': 'Kumiko', 'space-age': 'Space Age', 'brutalist': 'Brutalist', 'greco-roman': 'Greco-Roman'}
NUMBER = {1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five'}


def _wrap(paragraphs):
    out = []
    for p in paragraphs:
        if p.startswith(('  ', '==')) or not p: out.append(p)
        else: out.append(textwrap.fill(p, 78))
    return '\n'.join(out).rstrip() + '\n'


def _mm(value):
    text = f'{float(value):.2f}'.rstrip('0').rstrip('.')
    return text + ' mm'


def notes(title, family, kind, has_back, colors, settings, entry=None, shared_back=False, materials=False):
    """kind is 'bambu' or 'universal'. settings is the pack's PRINT-SETTINGS mapping."""
    lines = [title, f'{COLLECTIONS[family]} collection, Instax Mini Frames', '']
    if not has_back: lines += ['This download has the front only. This design has no back yet.', '']
    elif shared_back: lines += ['This download has the front and the one-piece standard back that every current Brutalist frame shares. Match the triangular locator on both pieces. Keep earlier circular-locator pairs together.', '']
    else: lines += ['This download has the front and its matching back. Keep the pair together.', '']
    lines += ['== In this download', '']
    if kind == 'bambu':
        lines += ['  ' + ('Front.3mf, Back.3mf' if has_back else 'Front.3mf').ljust(24) + ('editable Bambu Studio projects' if has_back else 'editable Bambu Studio project'),
                  '  Bambu-Settings/         process settings for each supported Bambu printer',
                  '  PRINT-SETTINGS.json     the same settings as a plain list']
    else:
        lines += ['  Universal/              3MF models for any slicer',
                  f'  STL/                    the same geometry as STL{", one file per color" if colors > 1 else ""}',
                  '  PRINT-SETTINGS.json     recommended settings as a plain list']
        if materials: lines += ['  MATERIALS.json          which part takes which color']
    lines += ['', '== Print', '', 'Units are millimeters. Keep the original size and orientation.', '']
    if colors > 1: lines += [f'{NUMBER.get(colors, colors)} filament colors on the front, in any colors you like.' + (' The back prints in one color.' if has_back else ''), '']
    else: lines += ['One filament color, in any color you like.', '']
    layer = ', '.join(f'{part.lower()} {_mm(settings[part]["layer_height"])}' for part in ('Front', 'Back') if part in settings)
    lines += [f'Layers: {layer}, first layer 0.2 mm. Supports, prime tower, raft and brim are off.', '']
    if family == 'greco-roman' and settings['Back'].get('wall_generator') == 'arachne':
        lines += ['Use Arachne for the narrow rails on the Greco-Roman back. Corinthian Arch, Rosette Cornice, Theatre Plan and Doric Entablature use the same back. Each magnet projects 1.1 mm from the rear. Keep the spring tips and loading slot free of glue.', '']
    if kind == 'bambu':
        lines += [('Open each 3MF' if has_back else 'Open the 3MF') + ' as a project in Bambu Studio. The saved printer is the P2S with a 0.4 mm nozzle. For another Bambu printer, select its 0.4 mm profile, then import the matching file from Bambu-Settings with File > Import > Import Configs. Choose your filament and plate, center the part and slice. No G-code is included.']
    elif colors > 1:
        lines += ['Open the 3MF from Universal/ in your slicer, then choose your printer and filaments. If you use the STL files instead, import all the front color parts together as one object so they stay aligned.']
    else:
        lines += ['Open the 3MF from Universal/ in your slicer, or use the STL files, then choose your printer and filament.']
    if has_back:
        edge = f' through the {entry} edge, seen from the front' if entry else ''
        lines += ['', '== Assemble', '', f'Glue three 6 x 3 mm disc magnets into the pockets on the back. Join the empty front and back, keeping glue out of the photo channel and the flexible retainers. When the glue has cured, slide a whole, untrimmed Instax Mini photo in{edge}.']
    lines += ['', '== More', '', f'  Assembly guide    {SITE}guide/', f'  This collection   {SITE}{family}/', '  License           Designs CC0 1.0. Code and tools MIT.']
    return _wrap(lines)


def settings_notes(title, family, machine, has_back):
    parts = 'the front and its back' if has_back else 'the front'
    return _wrap([title, f'{COLLECTIONS[family]} collection, Instax Mini Frames', '', f'Process settings for {parts} on the {machine.removesuffix(" 0.4 nozzle")} with a 0.4 mm nozzle.', '',
                  'Open the frame\'s 3MF project in Bambu Studio and select this printer with its 0.4 mm nozzle. Then import these files with File > Import > Import Configs. Choose your filament and plate, center the part and slice.', '',
                  f'  Downloads   {SITE}downloads/'])
