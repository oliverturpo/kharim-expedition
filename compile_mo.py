#!/usr/bin/env python
import struct
import array

def generate(po_file, mo_file):
    with open(po_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    messages = {}
    msgid = []
    msgstr = []
    current = None

    for line in lines:
        line = line.strip()

        # Skip comments and empty lines
        if line.startswith('#') or not line:
            continue

        if line.startswith('msgid '):
            # Save previous message
            if current == 'msgstr' and msgid is not None:
                id_text = ''.join(msgid)
                str_text = ''.join(msgstr)
                messages[id_text] = str_text

            # Start new msgid - decode escape sequences
            text = line[7:-1]  # Remove 'msgid "' and '"'
            # Manually decode common escape sequences
            text = text.replace('\\n', '\n').replace('\\t', '\t').replace('\\r', '\r').replace('\\"', '"').replace('\\\\', '\\')
            msgid = [text]
            current = 'msgid'

        elif line.startswith('msgstr '):
            # Decode escape sequences
            text = line[8:-1]  # Remove 'msgstr "' and '"'
            text = text.replace('\\n', '\n').replace('\\t', '\t').replace('\\r', '\r').replace('\\"', '"').replace('\\\\', '\\')
            msgstr = [text]
            current = 'msgstr'

        elif line.startswith('"') and line.endswith('"'):
            # Continuation line - decode escape sequences
            text = line[1:-1]
            text = text.replace('\\n', '\n').replace('\\t', '\t').replace('\\r', '\r').replace('\\"', '"').replace('\\\\', '\\')
            if current == 'msgid':
                msgid.append(text)
            elif current == 'msgstr':
                msgstr.append(text)

    # Add the last message
    if current == 'msgstr' and msgid is not None:
        id_text = ''.join(msgid)
        str_text = ''.join(msgstr)
        messages[id_text] = str_text

    # Keep the header with charset information - it's essential for Django!
    # The empty string entry contains metadata that Django needs

    keys = sorted(messages.keys())
    offsets = []
    ids = b''
    strs = b''

    for key in keys:
        offsets.append((len(ids), len(key), len(strs), len(messages[key])))
        ids += key.encode('utf-8') + b'\x00'
        strs += messages[key].encode('utf-8') + b'\x00'

    keystart = 7 * 4 + 16 * len(keys)
    valuestart = keystart + len(ids)

    koffsets = []
    voffsets = []

    for o1, l1, o2, l2 in offsets:
        koffsets += [l1, o1 + keystart]
        voffsets += [l2, o2 + valuestart]

    with open(mo_file, 'wb') as f:
        f.write(struct.pack('Iiiiiii',
                           0x950412de,        # Magic number
                           0,                  # Version
                           len(keys),          # Number of entries
                           7 * 4,              # Start of key index
                           7 * 4 + len(keys) * 8,  # Start of value index
                           0, 0))              # Size and offset of hash table

        f.write(array.array("i", koffsets).tobytes())
        f.write(array.array("i", voffsets).tobytes())
        f.write(ids)
        f.write(strs)

    print(f"Compiled {len(messages)} translations to {mo_file}")

if __name__ == '__main__':
    generate('locale/en/LC_MESSAGES/django.po', 'locale/en/LC_MESSAGES/django.mo')
